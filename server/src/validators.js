const { z } = require('zod')

const signupSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
  password: z.string().min(6).max(100)
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(100)
})

const profileUpdateSchema = z.object({
  name: z.string().min(2).max(100)
})

const taskCreateSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  completed: z.boolean().optional()
})

const taskUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  completed: z.boolean().optional()
})

module.exports = {
  signupSchema,
  loginSchema,
  profileUpdateSchema,
  taskCreateSchema,
  taskUpdateSchema
}

