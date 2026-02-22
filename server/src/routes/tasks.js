const express = require('express')
const { Op } = require('sequelize')
const { Task } = require('../models/task')
const { authMiddleware } = require('../middleware/auth')
const { taskCreateSchema, taskUpdateSchema } = require('../validators')

const router = express.Router()

router.use(authMiddleware)

router.get('/', async (req, res) => {
  const { q } = req.query
  const where = { userId: req.user.id }
  if (q) {
    where[Op.or] = [
      { title: { [Op.like]: `%${q}%` } },
      { description: { [Op.like]: `%${q}%` } }
    ]
  }
  const tasks = await Task.findAll({ where, order: [['id', 'DESC']] })
  return res.json(tasks)
})

router.post('/', async (req, res) => {
  try {
    const parsed = taskCreateSchema.parse(req.body)
    const task = await Task.create({ ...parsed, userId: req.user.id })
    return res.status(201).json(task)
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: e.errors })
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const parsed = taskUpdateSchema.parse(req.body)
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } })
    if (!task) return res.status(404).json({ error: 'Not found' })
    await task.update(parsed)
    return res.json(task)
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ error: e.errors })
    return res.status(500).json({ error: 'Internal server error' })
  }
})

router.delete('/:id', async (req, res) => {
  const deleted = await Task.destroy({ where: { id: req.params.id, userId: req.user.id } })
  if (!deleted) return res.status(404).json({ error: 'Not found' })
  return res.json({ success: true })
})

module.exports = router

