import { z } from 'zod'

/** Body of every failed request. code is stable and gets translated by the web app; message is for developers. */
export const ApiError = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    /** Problem by field name, for invalid input. */
    fields: z.record(z.string(), z.string()).optional(),
    /** Finds the details of an internal error in the server log. */
    requestId: z.string().optional(),
  }),
})
export type ApiError = z.infer<typeof ApiError>
