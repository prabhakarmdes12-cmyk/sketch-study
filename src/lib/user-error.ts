/**
 * The message we wrote for the user, or the fallback when the error came from the network,
 * the database or the image library. Those carry a cause, a code or their own error class.
 */
export function userMessage(error: unknown, fallback: string): string {
  if (!(error instanceof Error) || error.constructor !== Error) return fallback;
  if (error.cause !== undefined || "code" in error) return fallback;
  return /^(Failed query|Input |Vips|pngload|jpegload|webpload)/.test(error.message) ? fallback : error.message;
}
