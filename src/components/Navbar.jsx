import { useState } from 'react'
import { useAuth } from '../features/auth/AuthContext.jsx'

const navItems = [
  { id: 'discover', label: 'Discover' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'schedule', label: 'My Schedule' },
  { id: 'participation', label: 'My Participation' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'organiser', label: 'Organiser Dashboard' },
  { id: 'student', label: 'Student Dashboard' },
]

export default function Navbar({ currentPage, onNavigate }) {
  const { user, signOut, loading } = useAuth()
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    await signOut()
    setSigningOut(false)
    onNavigate('discover')
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href="#"
              className={currentPage === item.id ? 'nav-link active' : 'nav-link'}
              aria-current={currentPage === item.id ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); onNavigate(item.id) }}
            >
              {item.label}
            </a>
          </li>
        ))}
        <li className="nav-auth">
          {loading ? null : user ? (
            <>
              <span className="nav-user" title={user.email}>
                {user.email}
              </span>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleSignOut}
                disabled={signingOut}
              >
                {signingOut ? 'Logging out…' : 'Log out'}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onNavigate('auth')}
            >
              Log in
            </button>
          )}
        </li>
      </ul>
    </nav>
  )
}
