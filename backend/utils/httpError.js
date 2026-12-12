// Only deliberately authored, client-safe messages belong in HttpError.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Keep the original error for server logging while supplying a safe response.
export function withErrorMessage(handler, message = "Server Error") {
  return async (req, res, next) => {
    try {
      await handler(req, res);
    } catch (error) {
      if (!(error instanceof HttpError)) {
        error.publicMessage = message;
        error.status = 500;
      }
      next(error);
    }
  };
}
