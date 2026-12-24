/** An expected failure. Services throw it; the error filter turns it into a response. */
export class AppError extends Error {
  constructor(
    readonly status: number,
    /** Stable, translated by the web app. */
    readonly code: string,
    message: string,
    readonly fields?: Record<string, string>,
  ) {
    super(message)
  }
}
