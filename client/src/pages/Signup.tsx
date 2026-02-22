import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { api } from '../lib/api'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import { useToast } from '../components/Toast'

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  password: z.string().min(6)
})

export default function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { show } = useToast()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: any) => {
    setError('')
    try {
      await api.signup(data)
      show('Account created. Welcome!', 'success')
      navigate('/dashboard')
    } catch (e: any) {
      setError(e.message || 'Signup failed')
    }
  }

  return (
    <div className="mx-auto max-w-md py-12">
      <Card>
        <h1 className="mb-6 text-2xl font-semibold">Sign Up</h1>
        {error && <div className="mb-4 rounded bg-red-100 p-2 text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input type="email" label="Email" placeholder="you@example.com" {...register('email')} error={errors.email ? String(errors.email.message) : ''} />
          <Input type="text" label="Name" placeholder="Your name" {...register('name')} error={errors.name ? String(errors.name.message) : ''} />
          <Input type="password" label="Password" placeholder="••••••••" {...register('password')} error={errors.password ? String(errors.password.message) : ''} />
          <div className="flex items-center justify-between">
            <Button disabled={isSubmitting} type="submit">{isSubmitting ? <><Spinner />&nbsp;Creating</> : 'Create Account'}</Button>
            <p className="text-sm text-gray-600">Have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
          </div>
        </form>
      </Card>
    </div>
  )
}
