import Anthropic from '@anthropic-ai/sdk'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { Inject, Injectable, Logger } from '@nestjs/common'
import type { z } from 'zod'
import { ENV } from '../config/config.module.js'
import type { Env } from '../config/env.js'

export const MODEL = 'claude-haiku-5-5'
/** USD for a million tokens, by the length of what is sent. From platform.claude.com/docs/en/about-claude/pricing, January 2027. */
const PRICES = [{ upTo: 100_000, input: 0.1, output: 0.5 }, { upTo: Infinity, input: 0.5, output: 2.5 }]
const priceOf = (input: number, output: number) => {
  const price = PRICES.find((p) => input <= p.upTo)!
  return (input * price.input + output * price.output) / 1_000_000
}
/** What the service adds to a request on its own, such as the instructions for the shape of the answer. */
const ADDED_TOKENS = 1000

export type Question<T> = {
  /** Instructions. What comes from people belongs into content. */
  system: string
  content: string
  /** The shape of the answer. */
  schema: z.ZodType<T>
  /** With what the model thinks before it answers. */
  maxTokens: number
  effort: 'low' | 'medium'
}
type Used = { inputTokens: number; outputTokens: number; cost: number }
export type Answer<T> = Used & { result: 'ok'; value: T }
  /** It declined, or its answer cannot be used. Costs as much as any other. */
  | Used & { result: 'refused' | 'broken' }
  /** No answer. cost 0: surely nothing was billed; null: nobody knows. */
  | { result: 'failed'; cost: 0 | null }

/** The only place that talks to the Claude API. */
@Injectable()
export class Claude {
  /** Tests put a server of their own here. */
  baseURL = 'https://api.anthropic.com'
  /** For each of two tries. The web app gives up after 60 seconds. */
  timeout = 25_000
  private readonly logger = new Logger('Claude')

  constructor(@Inject(ENV) private readonly env: Env) {}

  get enabled() {
    return !!this.env.ANTHROPIC_API_KEY
  }

  /** The most that a question can cost: a token stands for at least one byte. */
  most({ system, content, schema, maxTokens }: Question<unknown>) {
    return priceOf(Buffer.byteLength(system + content + JSON.stringify(zodOutputFormat(schema).schema)) + ADDED_TOKENS, maxTokens)
  }

  async ask<T>({ system, content, schema, maxTokens, effort }: Question<T>): Promise<Answer<T>> {
    const client = new Anthropic({ apiKey: this.env.ANTHROPIC_API_KEY, authToken: null, baseURL: this.baseURL, timeout: this.timeout, maxRetries: 1 })
    const format = zodOutputFormat(schema)
    let message: Anthropic.Message
    try {
      message = await client.messages.create({
        model: MODEL, max_tokens: maxTokens, system, messages: [{ role: 'user', content }],
        output_config: { effort, format: { type: format.type, schema: format.schema } },
      })
    } catch (e) {
      // Only the kind of trouble: the message may quote what was sent
      if (e instanceof Anthropic.APIConnectionError || !(e instanceof Anthropic.APIError)) {
        this.logger.warn(`No answer: ${e instanceof Error ? e.name : 'unknown'}`)
        return { result: 'failed', cost: null }
      }
      this.logger.warn(`Refused with status ${e.status}${e instanceof Anthropic.AuthenticationError ? ', check ANTHROPIC_API_KEY' : ''}`)
      return { result: 'failed', cost: 0 }
    }
    const { input_tokens: inputTokens, output_tokens: outputTokens } = message.usage
    const used = { inputTokens, outputTokens, cost: priceOf(inputTokens, outputTokens) }
    if (message.stop_reason === 'refusal') return { ...used, result: 'refused' }
    // Anything else, such as max_tokens, cuts the answer off
    const value = message.stop_reason === 'end_turn' ? read(message, schema) : undefined
    return value === undefined ? { ...used, result: 'broken' } : { ...used, result: 'ok', value }
  }
}

function read<T>(message: Anthropic.Message, schema: z.ZodType<T>): T | undefined {
  const text = message.content.findLast((b) => b.type === 'text')?.text
  try {
    return schema.safeParse(JSON.parse(text ?? '')).data
  } catch {
    return undefined
  }
}
