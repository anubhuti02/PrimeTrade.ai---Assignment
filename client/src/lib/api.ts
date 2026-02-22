const API_URL = (typeof import.meta !== 'undefined' && (import.meta as any).env && (import.meta as any).env.VITE_API_URL) || ''

async function request(path: string, options: RequestInit = {}) {
  const base = API_URL || ''
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    credentials: 'include'
  })
  if (!res.ok) {
    let err
    try {
      err = await res.json()
    } catch {
      err = { error: res.statusText }
    }
    throw new Error((err && err.error) || 'Request failed')
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

export const api = {
  signup: (data: { email: string; name: string; password: string }) =>
    request('/api/auth/signup', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/profile/me'),
  updateMe: (data: { name: string }) =>
    request('/api/profile/me', { method: 'PUT', body: JSON.stringify(data) }),
  listTasks: (q?: string) => request(`/api/tasks${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  createTask: (data: { title: string; description?: string }) =>
    request('/api/tasks', { method: 'POST', body: JSON.stringify(data) }),
  updateTask: (id: number, data: { title?: string; description?: string; completed?: boolean }) =>
    request(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTask: (id: number) => request(`/api/tasks/${id}`, { method: 'DELETE' })
}
