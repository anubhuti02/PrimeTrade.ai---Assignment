import { forwardRef, InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  error?: string
  label?: string
}

const Input = forwardRef<HTMLInputElement, Props>(function Input({ className, error, label, id, ...props }, ref) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="mb-1 block text-sm font-medium">{label}</label>}
      <input id={inputId} ref={ref} className={cn('w-full rounded-md border border-gray-300 bg-white p-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:border-gray-700', className)} {...props} />
      {error && <div className="mt-1 text-sm text-red-600">{error}</div>}
    </div>
  )
})

export default Input

