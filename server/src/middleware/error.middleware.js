const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = Number(err.status || err.statusCode);

  const isValidClientError =
    Number.isInteger(statusCode) &&
    statusCode >= 400 &&
    statusCode < 500;

  let message = "An unexpected server error occurred.";

  if (err.type === "entity.too.large") {
    message = "Request body exceeds the 10KB limit.";
  } else if (err.type === "entity.parse.failed") {
    message = "Request body contains invalid JSON.";
  } else if (isValidClientError) {
    message = "The request could not be processed.";
  }

  const responseStatus = isValidClientError ? statusCode : 500;

  if (responseStatus >= 500) {
    console.error("API Error:", err);
  }

  return res.status(responseStatus).json({
    success: false,
    message,
  });
};

export default errorHandler;
