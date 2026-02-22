import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function Home() {
  return (
    <section className="hero">
      <h1 className="hero-title">Secure, Scalable Web Applications</h1>
      <p className="hero-sub">JWT auth, profile and tasks with a clean, responsive UI.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/signup"><Button size="lg">Get Started</Button></Link>
        <Link to="/login"><Button variant="ghost" size="lg">I already have an account</Button></Link>
      </div>
    </section>
  )
}
