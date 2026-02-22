"use client"
import { useEffect, useMemo, useState } from 'react'
import { api } from '../../lib/api'

type User = { id: number; email: string; name: string }
type Task = { id: number; title: string; description?: string; completed: boolean }

export default function Dashboard() {
  const [me, setMe] = useState<User | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [q, setQ] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    ;(async () => {
      try {
        const profile = await api.me()
        setMe(profile)
        const ts = await api.listTasks()
        setTasks(ts)
      } catch (e: any) {
        window.location.href = '/login'
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    if (!q) return tasks
    const qq = q.toLowerCase()
    return tasks.filter(t => (t.title + ' ' + (t.description || '')).toLowerCase().includes(qq))
  }, [q, tasks])

  async function addTask(formData: FormData) {
    setError('')
    const title = String(formData.get('title') || '')
    const description = String(formData.get('description') || '')
    if (!title) return
    try {
      const created = await api.createTask({ title, description })
      setTasks(prev => [created, ...prev])
      ;(document.getElementById('task-form') as HTMLFormElement)?.reset()
    } catch (e: any) {
      setError(e.message || 'Error creating task')
    }
  }

  async function toggleTask(id: number, completed: boolean) {
    const updated = await api.updateTask(id, { completed })
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)))
  }

  async function removeTask(id: number) {
    await api.deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  async function logout() {
    await api.logout()
    window.location.href = '/login'
  }

  async function updateName(formData: FormData) {
    setError('')
    const name = String(formData.get('name') || '')
    if (!name) return
    try {
      const updated = await api.updateMe({ name })
      setMe(updated)
    } catch (e: any) {
      setError(e.message || 'Update failed')
    }
  }

  if (!me) return null

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button onClick={logout} className="rounded bg-gray-800 px-3 py-2 text-white">Logout</button>
      </div>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Profile</h2>
        <div className="mb-2 text-sm text-gray-600">{me.email}</div>
        <form action={updateName} className="flex gap-2">
          <input name="name" defaultValue={me.name} className="flex-1 rounded border p-2" />
          <button className="rounded bg-blue-600 px-4 py-2 text-white">Save</button>
        </form>
      </section>

      <section className="rounded border bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-medium">Tasks</h2>
          <input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} className="rounded border p-2" />
        </div>
        {error && <div className="mb-3 rounded bg-red-100 p-2 text-red-700">{error}</div>}
        <form id="task-form" action={addTask} className="mb-4 grid grid-cols-3 gap-2">
          <input name="title" placeholder="Title" className="col-span-1 rounded border p-2" />
          <input name="description" placeholder="Description" className="col-span-1 rounded border p-2" />
          <button className="col-span-1 rounded bg-blue-600 px-4 py-2 text-white">Add</button>
        </form>
        <ul className="divide-y">
          {filtered.map(t => (
            <li key={t.id} className="flex items-center justify-between py-2">
              <div>
                <div className={`font-medium ${t.completed ? 'line-through text-gray-500' : ''}`}>{t.title}</div>
                {t.description && <div className="text-sm text-gray-600">{t.description}</div>}
              </div>
              <div className="flex items-center gap-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={t.completed} onChange={e => toggleTask(t.id, e.target.checked)} />
                  Done
                </label>
                <button onClick={() => removeTask(t.id)} className="rounded bg-red-600 px-2 py-1 text-white">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

