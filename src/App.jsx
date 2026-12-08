import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import SchedulePage from './pages/SchedulePage.jsx'
import ParticipationPage from './pages/ParticipationPage.jsx'
import RecommendationsPage from './pages/RecommendationsPage.jsx'
import OrganiserDashboardPage from './pages/OrganiserDashboardPage.jsx'

import AuthForm from './features/auth/AuthForm.jsx'
import RequireAuth from './features/auth/RequireAuth.jsx'
import { useAuth } from './features/auth/AuthContext.jsx'
import ProgrammesPage from './features/programmes/ProgrammesPage.jsx'
import StudentDashboardPage from './pages/StudentDashboardPage.jsx'

const pages = {
  discover: { title: 'Discover Programmes', component: DiscoverPage, requiresAuth: false },
  programmes: { title: 'Programme Management', component: ProgrammesPage, requiresAuth: true },
  schedule: { title: 'My Schedule', component: SchedulePage, requiresAuth: true },
  participation: { title: 'My Participation', component: ParticipationPage, requiresAuth: true },
  recommendations: { title: 'Recommendations', component: RecommendationsPage, requiresAuth: false },
  organiser: { title: 'Organiser Dashboard', component: OrganiserDashboardPage, requiresAuth: true },
  student: { title: 'Student Dashboard', component: StudentDashboardPage, requiresAuth: true },
  auth: { title: 'Account', component: AuthForm, requiresAuth: false, onLoginSuccessPage: 'discover' },
}
export default function App({ currentPage, onNavigate }) {
  const { user, loading } = useAuth()
  // Signed-in users who land on the login page go straight to Discover.
  const effectivePage = currentPage === 'auth' && !loading && user ? 'discover' : currentPage
  const page = pages[effectivePage] ?? pages.discover
  const { title, component: PageComponent, requiresAuth, onLoginSuccessPage } = page

  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); onNavigate('discover') }}>
          <span className="brand-name">JomJoin!</span>
          <span className="brand-tagline">Join smarter, not harder.</span>
        </a>
      </header>
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />
      <main className="app-main">
        {requiresAuth ? (
          <RequireAuth onNavigate={onNavigate}>
            <PageComponent title={title} />
          </RequireAuth>
        ) : (
          <PageComponent
            title={title}
            {...(onLoginSuccessPage ? { onLoginSuccess: () => onNavigate(onLoginSuccessPage) } : {})}
          />
        )}
      </main>
      <Footer />
    </div>
  )
}

