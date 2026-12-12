import { HttpError } from "../utils/httpError.js";

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (res.headersSent) return next(error);

  const status = error.status >= 400 && error.status <= 599 ? error.status : 500;
  const message = error instanceof HttpError
    ? error.message
    : error.publicMessage || "Server Error";

  res.status(status).json({ message });
}
