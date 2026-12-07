import { useAuth } from './AuthContext.jsx'

/**
 * Renders children only for signed-in users; otherwise shows a prompt with a
 * button that jumps to the auth page. Guests can still browse programmes.
 */
export default function RequireAuth({ children, onNavigate }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <section className="page">
        <p className="auth-status">Checking your session…</p>
      </section>
    )
  }

  if (!user) {
    return (
      <section className="page">
        <div className="card auth-gate">
          <h2>Log in required</h2>
          <p>You need to be logged in to use this page. Browsing programmes is open to everyone.</p>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('auth')}>
            Log in or sign up
          </button>
        </div>
      </section>
    )
  }

  return children
}
