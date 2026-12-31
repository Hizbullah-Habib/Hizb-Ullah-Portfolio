const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    message: "The requested API route was not found.",
  });
};

export default notFoundHandler;
