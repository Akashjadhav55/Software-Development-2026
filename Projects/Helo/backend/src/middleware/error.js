class AppError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
    }
}

// Wraps async routes so rejected promises go to errorHandler
const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// Runs when no route matched
const notFound = (req, _res, next) =>
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));

// Centralized 4-arg error middleware
function errorHandler(err, _req, res, _next) {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if (err.name === 'CastError') { statusCode = 400; message = `Invalid ${err.path}`; }
    if (err.code === 11000) { statusCode = 409; message = 'Duplicate value'; }
    if (err.name === 'ValidationError') { statusCode = 400; }

    const isProd = process.env.NODE_ENV === 'production';
    res.status(statusCode).json({
        success: false,
        message: isProd && statusCode === 500 ? 'Internal Server Error' : message,
        ...(isProd ? {} : { stack: err.stack }),
    });
}

module.exports = { AppError, asyncHandler, notFound, errorHandler };