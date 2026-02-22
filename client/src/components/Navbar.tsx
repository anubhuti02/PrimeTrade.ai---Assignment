import { Link, useLocation } from 'react-router-dom'
import Button from './ui/Button'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const loc = useLocation()
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-semibold">PrimeTrade</Link>
        <nav className="flex items-center gap-3">
          {loc.pathname !== '/' && (
            <Link to="/dashboard" className={`text-sm ${loc.pathname === '/dashboard' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>Dashboard</Link>
          )}
          <Link to="/login" className={`text-sm ${loc.pathname === '/login' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>Login</Link>
          <Link to="/signup"><Button variant="primary" size="sm">Sign Up</Button></Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
