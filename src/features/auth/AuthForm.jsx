import { useState } from 'react'
import { useAuth } from './AuthContext.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Maps Supabase auth errors to messages a student user can act on.
function friendlyError(message) {
  if (/invalid login credentials/i.test(message)) {
    return 'Wrong email or password. Please try again.'
  }
  if (/user already registered/i.test(message)) {
    return 'An account with this email already exists. Try logging in instead.'
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email first — check your inbox for the confirmation link.'
  }
  if (/rate limit|too many/i.test(message)) {
    return 'Too many attempts. Please wait a moment and try again.'
  }
  if (/password.*at least/i.test(message)) {
    return message
  }
  return message || 'Something went wrong. Please try again.'
}

function validate(email, password, mode) {
  const errors = {}
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  if (mode === 'signup' && !/[A-Za-z]/.test(password)) {
    errors.password = 'Password must contain at least one letter.'
  }
  return errors
}

export default function AuthForm({ onLoginSuccess }) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [confirmationSent, setConfirmationSent] = useState(false)

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setErrors({})
    setFormError('')
    setConfirmationSent(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validation = validate(email.trim(), password, mode)
    setErrors(validation)
    setFormError('')
    if (Object.keys(validation).length > 0) return

    setSubmitting(true)
    const { data, error } =
      mode === 'login'
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password)
    setSubmitting(false)

    if (error) {
      setFormError(friendlyError(error.message))
      return
    }
    if (mode === 'signup' && data.session === null) {
      // Email confirmation is enabled on the project — no session yet.
      setConfirmationSent(true)
      return
    }
    onLoginSuccess?.()
  }

  if (confirmationSent) {
    return (
      <section className="page">
        <div className="card auth-card">
          <h2>Check your inbox 📬</h2>
          <p>
            We sent a confirmation link to <strong>{email.trim()}</strong>.
            Click it to activate your account, then come back here to log in.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => switchMode('login')}>
            Back to login
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="card auth-card">
        <h2>{mode === 'login' ? 'Log in to JomJoin!' : 'Create your JomJoin account'}</h2>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchMode('login')}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchMode('signup')}
          >
            Sign up
          </button>
        </div>

        {formError && (
          <p className="auth-error" role="alert">
            {formError}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            Email
            <input
              type="email"
              value={email}
              autoComplete="email"
              placeholder="you@campus.edu"
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="auth-field-error">{errors.email}</span>}
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              value={password}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder="At least 6 characters"
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password && <span className="auth-field-error">{errors.password}</span>}
          </label>

          <button type="submit" className="btn btn-primary auth-submit" disabled={submitting}>
            {submitting ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
          </button>
        </form>
      </div>
    </section>
  )
}
