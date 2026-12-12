import { HttpError } from "../utils/httpError.js";

// Preserve the required-field checks already performed by the original routes.
export function requireFields(fields, message) {
  return (req, res, next) => {
    if (fields.some((field) => !req.body[field])) {
      return next(new HttpError(400, message));
    }
    next();
  };
}

export function requireFile(req, res, next) {
  if (!req.file) return next(new HttpError(400, "No file uploaded"));
  next();
}
