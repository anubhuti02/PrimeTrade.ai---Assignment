const express = require('express')
const { User } = require('../models/user')
const { authMiddleware } = require('../middleware/auth')
const { profileUpdateSchema } = require('../validators')

const router = express.Router()

router.use(authMiddleware)

router.get('/me', async (req, res) => {
  const user = await User.findByPk(req.user.id)
  if (!user) return res.status(404).json({ error: 'Not found' })
  return res.json({ id: user.id, email: user.email, name: user.name })
})

router.put('/me', async (req, res) => {
  try {
    const parsed = profileUpdateSchema.parse(req.body)
    const user = await User.findByPk(req.user.id)
    if (!user) return res.status(404).json({ error: 'Not found' })
    user.name = parsed.name
    await user.save()
    return res.json({ id: user.id, email: user.email, name: user.name })
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: e.errors })
    return res.status(500).json({ error: 'Internal server error' })
  }
})

module.exports = router

