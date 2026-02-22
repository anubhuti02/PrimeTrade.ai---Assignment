const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next) {
  const { JWT_SECRET = 'devsecret' } = process.env
  const token =
    (req.cookies && req.cookies.token) ||
    (req.headers.authorization && req.headers.authorization.split(' ')[1])

  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = { id: payload.sub, email: payload.email }
    return next()
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

module.exports = { authMiddleware }

