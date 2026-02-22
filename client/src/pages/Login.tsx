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
  password: z.string().min(6)
})

export default function Login() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { show } = useToast()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: any) => {
    setError('')
    try {
      await api.login(data)
      show('Welcome back!', 'success')
      navigate('/dashboard')
    } catch (e: any) {
      setError(e.message || 'Login failed')
    }
  }

  return (
    <div className="mx-auto max-w-md py-12">
      <Card>
        <h1 className="mb-6 text-2xl font-semibold">Login</h1>
        {error && <div className="mb-4 rounded bg-red-100 p-2 text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input type="email" label="Email" placeholder="you@example.com" {...register('email')} error={errors.email ? String(errors.email.message) : ''} />
          <Input type="password" label="Password" placeholder="••••••••" {...register('password')} error={errors.password ? String(errors.password.message) : ''} />
          <div className="flex items-center justify-between">
            <Button disabled={isSubmitting} type="submit">{isSubmitting ? <><Spinner />&nbsp;Signing in</> : 'Login'}</Button>
            <p className="text-sm text-gray-600">No account? <Link className="text-blue-600" to="/signup">Sign up</Link></p>
          </div>
        </form>
      </Card>
    </div>
  )
}
