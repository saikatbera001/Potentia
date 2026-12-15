const jwt = require("jsonwebtoken");

/**
 * Optional JWT verification middleware.
 * Rejects forged/invalid Bearer tokens with 401, while allowing unauthenticated
 * demo requests to fall back gracefully when no Authorization header is sent.
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    req.user = null;
    return next();
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token"
    });
  }
}

module.exports = { optionalAuth };
