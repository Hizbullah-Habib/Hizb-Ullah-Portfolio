export const successResponse = (
  res,
  {
    statusCode = 200,
    message = "Request successful.",
    data = null,
  } = {},
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = (
  res,
  {
    statusCode = 500,
    message = "An unexpected server error occurred.",
  } = {},
) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};
