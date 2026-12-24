import { Inject, Injectable } from '@nestjs/common'
import * as oidc from 'openid-client'
import { AppError } from '../common/app-error.js'
import { ENV } from '../config/config.module.js'
import type { Env } from '../config/env.js'

/** What a browser has to keep between leaving for Google and coming back. */
export type Attempt = { state: string; nonce: string; verifier: string }
export type GoogleProfile = { subject: string; email: string; emailVerified: boolean; first: string; last: string }

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/** Speaks OpenID Connect with Google; knows nothing about accounts. */
@Injectable()
export class GoogleClient {
  /** The tests put a fake provider here. */
  issuer = new URL('https://accounts.google.com')
  private config?: Promise<oidc.Configuration>

  constructor(@Inject(ENV) private readonly env: Env) {}

  get enabled() {
    return !!this.env.GOOGLE_CLIENT_ID
  }

  /** The page at Google to send the browser to, and what to remember until it returns. */
  async start(): Promise<{ url: URL; attempt: Attempt }> {
    const config = await this.configuration()
    const attempt = { state: oidc.randomState(), nonce: oidc.randomNonce(), verifier: oidc.randomPKCECodeVerifier() }
    const url = oidc.buildAuthorizationUrl(config, {
      redirect_uri: this.callback().href,
      scope: 'openid email profile',
      state: attempt.state,
      nonce: attempt.nonce,
      code_challenge: await oidc.calculatePKCECodeChallenge(attempt.verifier),
      code_challenge_method: 'S256',
      // Always ask which account: otherwise a link on another site could sign somebody in without a click
      prompt: 'select_account',
    })
    return { url, attempt }
  }

  /** Checks Google's answer and trades the code for the person's data. Tokens are dropped right here. */
  async finish(query: string, attempt: Attempt | undefined): Promise<GoogleProfile> {
    const answer = new URLSearchParams(query)
    if (!attempt || answer.get('state') !== attempt.state) throw new AppError(400, 'google_expired', 'Unknown or used state')
    if (answer.get('error') === 'access_denied') throw new AppError(400, 'google_cancelled', 'Cancelled at Google')
    const config = await this.configuration()
    const url = this.callback()
    url.search = query
    const tokens = await oidc.authorizationCodeGrant(config, url, {
      expectedState: attempt.state, expectedNonce: attempt.nonce, pkceCodeVerifier: attempt.verifier, idTokenExpected: true,
    })
    const claims = tokens.claims()!
    const first = text(claims.given_name)
    const last = text(claims.family_name)
    return {
      subject: claims.sub,
      email: text(claims.email),
      emailVerified: claims.email_verified === true,
      // The profile page allows 40 characters
      first: (first || (last ? '' : text(claims.name))).slice(0, 40),
      last: last.slice(0, 40),
    }
  }

  private callback() {
    return new URL('/api/auth/google/callback', this.env.PUBLIC_URL)
  }

  /** Google's addresses, asked for once; after a failure the next sign-in asks again. */
  private configuration() {
    const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = this.env
    if (!id) throw new AppError(404, 'google_unavailable', 'Sign in with Google is not set up')
    this.config ??= oidc.discovery(this.issuer, id, secret, undefined, {
      timeout: 10,
      // Without the first one the library trusts TLS and does not check the signature of the ID token
      execute: [oidc.enableNonRepudiationChecks, ...(this.issuer.protocol === 'http:' ? [oidc.allowInsecureRequests] : [])],
    }).catch((e) => {
      this.config = undefined
      throw e
    })
    return this.config
  }
}
