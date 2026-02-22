require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const { sequelize } = require('./db')

const authRoutes = require('./routes/auth')
const profileRoutes = require('./routes/profile')
const taskRoutes = require('./routes/tasks')

const app = express()

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000'

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true
  })
)
app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.use('/api/auth', authRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/tasks', taskRoutes)

app.use((err, _req, res, _next) => {
  return res.status(500).json({ error: 'Internal server error' })
})

async function start() {
  await sequelize.sync()
  const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
  app.listen(PORT, () => console.log(`API running on :${PORT}`))
}

start().catch((e) => {
  console.error(e)
  process.exit(1)
})

