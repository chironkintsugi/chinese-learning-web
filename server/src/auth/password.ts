import { hash, verify, type Options } from '@node-rs/argon2'

/** OWASP's recommendation for Argon2id; algorithm 2 is Argon2id (the library's enum has no value at run time). */
const OPTIONS: Options = { algorithm: 2, memoryCost: 19456, timeCost: 2, parallelism: 1 }

/** Vietnamese letters reach us composed or decomposed depending on the device; both have to give the same hash. */
const same = (password: string) => password.normalize('NFC')

export const hashPassword = (password: string) => hash(same(password), OPTIONS)
export const verifyPassword = (stored: string, password: string) => verify(stored, same(password))
