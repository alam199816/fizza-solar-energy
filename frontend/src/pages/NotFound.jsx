import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="grid min-h-[60vh] place-items-center text-center"><div><h1 className="font-display text-4xl font-bold">Page not found</h1><Link to="/" className="btn-primary mt-6">Back to home</Link></div></div>
}
