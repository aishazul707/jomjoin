import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './features/auth/AuthContext.jsx'
import './styles/global.css'

function Root() {
  // Simple state-based navigation. Swap for a router later if the team needs deep links.
  const [page, setPage] = useState('discover')
  return (
    <StrictMode>
      <AuthProvider>
        <App currentPage={page} onNavigate={setPage} />
      </AuthProvider>
    </StrictMode>
  )
}

createRoot(document.getElementById('root')).render(<Root />)
