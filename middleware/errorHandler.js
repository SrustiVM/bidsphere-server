// Centralized error handler — keeps controllers clean
module.exports = function errorHandler(err, req, res, _next) {
  console.error("[error]", err.message);
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid id" });
  }
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
};
