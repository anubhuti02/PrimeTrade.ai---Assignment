const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { User } = require('../models/user')
const { signupSchema, loginSchema } = require('../validators')

const router = express.Router()

function setAuthCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production'
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'strict' : 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000
  })
}

router.post('/signup', async (req, res) => {
  try {
    const parsed = signupSchema.parse(req.body)
    const existing = await User.findOne({ where: { email: parsed.email } })
    if (existing) return res.status(409).json({ error: 'Email already in use' })
    const passwordHash = await bcrypt.hash(parsed.password, 12)
    const user = await User.create({
      email: parsed.email,
      name: parsed.name,
      passwordHash
    })
    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET || 'devsecret',
      { subject: String(user.id), expiresIn: '7d' }
    )
    setAuthCookie(res, token)
    return res.status(201).json({ id: user.id, email: user.email, name: user.name })
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: e.errors })
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const parsed = loginSchema.parse(req.body)
    const user = await User.findOne({ where: { email: parsed.email } })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(parsed.password, user.passwordHash)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET || 'devsecret',
      { subject: String(user.id), expiresIn: '7d' }
    )
    setAuthCookie(res, token)
    return res.json({ id: user.id, email: user.email, name: user.name })
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: e.errors })
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/logout', (req, res) => {
  const isProd = process.env.NODE_ENV === 'production'
  res.cookie('token', '', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'strict' : 'lax',
    path: '/',
    maxAge: 0
  })
  return res.json({ success: true })
})

module.exports = router

