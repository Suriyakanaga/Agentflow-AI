export class AppError extends Error {
  constructor(message, statusCode = 500, code = "INTERNAL_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export const notFound = (resource = "Resource") => new AppError(`${resource} not found`, 404, "NOT_FOUND");
