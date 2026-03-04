export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  // eslint-disable-line no-unused-vars
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Unexpected server error',
    details: err.details || null
  });
}
