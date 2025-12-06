// Global Error Handling Middleware

export default function globalErrorHandler(err, req, res, next) {
  // Set default values
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "ERROR";

  // Send response
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
}
