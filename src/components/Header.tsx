import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <Link to="/" className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors">
          Sreeram Muddu
        </Link>
      </div>
    </header>
  )
}
