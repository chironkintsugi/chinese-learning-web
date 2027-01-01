import { createServer, type IncomingHttpHeaders } from 'node:http'
import type { AddressInfo } from 'node:net'

type Asked = {
  headers: IncomingHttpHeaders
  body: { model: string; max_tokens: number; system: string; messages: { role: string; content: string }[]; output_config: { effort: string; format: { schema: object } } }
}
/** value is what the model says, as JSON; text takes its place when that is to be broken. A status answers with an error. */
export type Reply = { value?: unknown; text?: string; stop?: string; status?: number; input?: number; output?: number; /** Milliseconds. */ wait?: number }

/** A small Messages API, so that tests never contact Anthropic and cost nothing. */
export async function startFakeClaude() {
  const fake = {
    url: '',
    asked: [] as Asked[],
    reply: (_: Asked): Reply => ({ value: { topic: null } }),
    /** What the last question was about. */
    content: () => JSON.parse(fake.asked.at(-1)!.body.messages[0].content),
    close: () => new Promise((done) => { server.close(done); server.closeAllConnections() }),
  }
  const server = createServer(async (req, res) => {
    let body = ''
    for await (const part of req) body += part
    const send = (status: number, answer: object) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(answer))
    if (req.method !== 'POST' || req.url !== '/v1/messages') return send(404, { type: 'error', error: { type: 'not_found_error', message: 'unknown' } })
    const asked: Asked = { headers: req.headers, body: JSON.parse(body) }
    fake.asked.push(asked)
    const { value, text = JSON.stringify(value), stop = 'end_turn', status = 200, input = 1000, output = 100, wait = 0 } = fake.reply(asked)
    if (wait) await new Promise((done) => setTimeout(done, wait))
    if (status !== 200) return send(status, { type: 'error', error: { type: 'api_error', message: body } })
    send(200, {
      id: 'msg_1', type: 'message', role: 'assistant', model: asked.body.model, stop_reason: stop, stop_sequence: null,
      content: [{ type: 'thinking', thinking: '', signature: 'x' }, ...(stop === 'refusal' ? [] : [{ type: 'text', text, citations: null }])],
      usage: { input_tokens: input, output_tokens: output, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 },
    })
  })
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  fake.url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  return fake
}
export type FakeClaude = Awaited<ReturnType<typeof startFakeClaude>>
