import { createHash, createSign, generateKeyPairSync, randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'

const newKey = () => generateKeyPairSync('rsa', { modulusLength: 2048 })
const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')

export const CLIENT = { GOOGLE_CLIENT_ID: 'test-client', GOOGLE_CLIENT_SECRET: 'test-secret' }
/** The person who signs in at the fake provider. */
export const AN = { sub: 'google-1', email: 'an@example.com', email_verified: true, given_name: 'An', family_name: 'Nguyễn' }

/** A small OpenID Connect provider that signs its own tokens, so that tests never contact Google. */
export async function startFakeGoogle() {
  const key = newKey()
  const stranger = newKey()
  const codes = new Map<string, { params: URLSearchParams; claims: object; forged: boolean }>()
  let issuer = ''

  const server = createServer(async (req, res) => {
    const send = (status: number, body: object) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))
    if (req.url === '/.well-known/openid-configuration') {
      return send(200, {
        issuer, authorization_endpoint: `${issuer}/auth`, token_endpoint: `${issuer}/token`, jwks_uri: `${issuer}/keys`,
        response_types_supported: ['code'], subject_types_supported: ['public'], id_token_signing_alg_values_supported: ['RS256'],
      })
    }
    if (req.url === '/keys') return send(200, { keys: [{ ...key.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'RS256', use: 'sig' }] })
    let body = ''
    for await (const part of req) body += part
    const form = new URLSearchParams(body)
    const code = form.get('code') ?? ''
    const grant = codes.get(code)
    codes.delete(code) // like Google, accepts a code once
    const verifier = createHash('sha256').update(form.get('code_verifier') ?? '').digest('base64url')
    if (!grant || verifier !== grant.params.get('code_challenge') || form.get('client_secret') !== CLIENT.GOOGLE_CLIENT_SECRET
      || form.get('redirect_uri') !== grant.params.get('redirect_uri')) return send(400, { error: 'invalid_grant' })
    const now = Math.floor(Date.now() / 1000)
    const claims = { iss: issuer, aud: CLIENT.GOOGLE_CLIENT_ID, iat: now, exp: now + 3600, nonce: grant.params.get('nonce'), ...grant.claims }
    const content = `${encode({ alg: 'RS256', kid: 'k1' })}.${encode(claims)}`
    const signature = createSign('RSA-SHA256').update(content).sign((grant.forged ? stranger : key).privateKey, 'base64url')
    send(200, { access_token: 'fake-access-token', token_type: 'Bearer', expires_in: 3600, id_token: `${content}.${signature}` })
  })
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  issuer = `http://127.0.0.1:${(server.address() as AddressInfo).port}`

  return {
    issuer,
    /** The person agrees; gives the query Google sends the browser back with. claims change the ID token. */
    agree(authUrl: string, claims: object = AN, forged = false) {
      const params = new URL(authUrl).searchParams
      const code = randomUUID()
      codes.set(code, { params, claims, forged })
      return new URLSearchParams({ code, state: params.get('state')! })
    },
    close: () => new Promise((done) => server.close(done)),
  }
}
export type FakeGoogle = Awaited<ReturnType<typeof startFakeGoogle>>
