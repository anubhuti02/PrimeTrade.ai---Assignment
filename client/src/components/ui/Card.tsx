import { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export default function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950', className)} {...props} />
}

