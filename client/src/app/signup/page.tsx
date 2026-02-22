"use client"
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { api } from '../../lib/api'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  password: z.string().min(6)
})

export default function SignupPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: any) => {
    setError('')
    try {
      await api.signup(data)
      router.push('/dashboard')
    } catch (e: any) {
      setError(e.message || 'Signup failed')
    }
  }

  return (
    <main className="mx-auto max-w-md py-12">
      <h1 className="mb-6 text-2xl font-semibold">Sign Up</h1>
      {error && <div className="mb-4 rounded bg-red-100 p-2 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1 block">Email</label>
          <input type="email" className="w-full rounded border p-2" {...register('email')} />
          {errors.email && <p className="text-sm text-red-600">{String(errors.email.message)}</p>}
        </div>
        <div>
          <label className="mb-1 block">Name</label>
          <input type="text" className="w-full rounded border p-2" {...register('name')} />
          {errors.name && <p className="text-sm text-red-600">{String(errors.name.message)}</p>}
        </div>
        <div>
          <label className="mb-1 block">Password</label>
          <input type="password" className="w-full rounded border p-2" {...register('password')} />
          {errors.password && <p className="text-sm text-red-600">{String(errors.password.message)}</p>}
        </div>
        <button disabled={isSubmitting} className="rounded bg-blue-600 px-4 py-2 text-white">{isSubmitting ? 'Submitting...' : 'Create Account'}</button>
        <p className="text-sm text-gray-600">Have an account? <Link className="text-blue-600" href="/login">Login</Link></p>
      </form>
    </main>
  )
}

