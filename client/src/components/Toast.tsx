import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type Toast = { id: number; type: 'success' | 'error' | 'info'; message: string }

const Ctx = createContext<{ show: (message: string, type?: Toast['type']) => void } | null>(null)

export function useToast() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('ToastProvider missing')
  return ctx
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([])
  const show = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Date.now() + Math.random()
    setItems(prev => [...prev, { id, type, message }])
    setTimeout(() => setItems(prev => prev.filter(i => i.id !== id)), 3500)
  }, [])
  const value = useMemo(() => ({ show }), [show])
  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-50 space-y-2">
        {items.map(t => (
          <div key={t.id} className={`pointer-events-auto rounded-md px-4 py-2 text-white shadow ${t.type === 'success' ? 'bg-green-600' : t.type === 'error' ? 'bg-red-600' : 'bg-gray-900'}`}>{t.message}</div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

