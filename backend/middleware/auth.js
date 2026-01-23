const jwt = require("jsonwebtoken")

module.exports = function auth(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ error: "Missing Authorization header" })
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.decode(token)

    if (!decoded || !decoded.sub) {
      return res.status(401).json({ error: "Invalid token" })
    }

    req.user = { id: decoded.sub }
    next()
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" })
  }
}
