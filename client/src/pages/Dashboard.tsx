import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Skeleton from '../components/ui/Skeleton'
import Spinner from '../components/ui/Spinner'
import { useToast } from '../components/Toast'

type User = { id: number; email: string; name: string }
type Task = { id: number; title: string; description?: string; completed: boolean }

export default function Dashboard() {
  const navigate = useNavigate()
  const [me, setMe] = useState<User | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const { show } = useToast()

  useEffect(() => {
    ;(async () => {
      try {
        const profile = await api.me()
        setMe(profile)
        const ts = await api.listTasks()
        setTasks(ts)
      } catch {
        navigate('/login', { replace: true })
      } finally {
        setLoading(false)
      }
    })()
  }, [navigate])

  const filtered = useMemo(() => {
    if (!q) return tasks
    const qq = q.toLowerCase()
    return tasks.filter(t => (t.title + ' ' + (t.description || '')).toLowerCase().includes(qq))
  }, [q, tasks])

  async function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const formData = new FormData(form)
    const title = String(formData.get('title') || '')
    const description = String(formData.get('description') || '')
    if (!title) return
    try {
      const created = await api.createTask({ title, description })
      setTasks(prev => [created, ...prev])
      form?.reset()
      show('Task created', 'success')
    } catch (e: any) {
      setError(e.message || 'Error creating task')
      show('Failed to create task', 'error')
    }
  }

  async function toggleTask(id: number, completed: boolean) {
    const updated = await api.updateTask(id, { completed })
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)))
  }

  async function removeTask(id: number) {
    await api.deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
    show('Task deleted', 'info')
  }

  async function logout() {
    await api.logout()
    navigate('/login', { replace: true })
  }

  async function updateName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const formData = new FormData(e.currentTarget)
    const name = String(formData.get('name') || '')
    if (!name) return
    try {
      const updated = await api.updateMe({ name })
      setMe(updated)
    } catch (e: any) {
      setError(e.message || 'Update failed')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-40" />
        <Card>
          <Skeleton className="mb-3 h-6 w-28" />
          <Skeleton className="mb-2 h-4 w-64" />
          <Skeleton className="h-10 w-full" />
        </Card>
        <Card>
          <Skeleton className="mb-3 h-6 w-20" />
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </Card>
      </div>
    )
  }
  if (!me) return null

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Button variant="secondary" onClick={logout}>Logout</Button>
      </div>

      <Card>
        <h2 className="mb-3 text-lg font-medium">Profile</h2>
        <div className="mb-2 text-sm text-gray-600 dark:text-gray-300">{me.email}</div>
        <form onSubmit={updateName} className="flex gap-2">
          <input name="name" defaultValue={me.name} className="flex-1 rounded border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-900" />
          <Button type="submit">Save</Button>
        </form>
      </Card>

      <Card>
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-medium">Tasks</h2>
          <input placeholder="Search tasks" value={q} onChange={e => setQ(e.target.value)} className="rounded border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-900" />
        </div>
        {error && <div className="mb-3 rounded bg-red-100 p-2 text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</div>}
        <form onSubmit={addTask} className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <input name="title" placeholder="Title" className="rounded border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-900" />
          <input name="description" placeholder="Description" className="rounded border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-900" />
          <Button type="submit">Add</Button>
        </form>
        {filtered.length === 0 ? (
          <div className="rounded-md border border-dashed p-6 text-center text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">No tasks yet. Create your first task above.</div>
        ) : (
          <ul className="divide-y">
            {filtered.map(t => (
              <li key={t.id} className="flex items-center justify-between py-2">
                <div>
                  <div className={`font-medium ${t.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>{t.title}</div>
                  {t.description && <div className="text-sm text-gray-600 dark:text-gray-400">{t.description}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={t.completed} onChange={e => toggleTask(t.id, e.target.checked)} />
                    Done
                  </label>
                  <Button variant="danger" size="sm" onClick={() => removeTask(t.id)}>Delete</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </main>
  )
}
