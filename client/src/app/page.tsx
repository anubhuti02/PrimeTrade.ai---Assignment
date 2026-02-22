import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-semibold">Welcome</h1>
      <p className="text-gray-600">Log in to access your dashboard.</p>
      <div className="flex gap-4">
        <Link href="/login" className="rounded bg-blue-600 px-4 py-2 text-white">Login</Link>
        <Link href="/signup" className="rounded border border-blue-600 px-4 py-2 text-blue-600">Sign Up</Link>
      </div>
    </main>
  )
}

