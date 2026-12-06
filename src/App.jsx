import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import SchedulePage from './pages/SchedulePage.jsx'
import ParticipationPage from './pages/ParticipationPage.jsx'
import RecommendationsPage from './pages/RecommendationsPage.jsx'
import OrganiserDashboardPage from './pages/OrganiserDashboardPage.jsx'
import StudentDashboardPage from './pages/StudentDashboardPage.jsx'


const pages = {
  discover: { title: 'Discover Programmes', component: DiscoverPage },
  schedule: { title: 'My Schedule', component: SchedulePage },
  participation: { title: 'My Participation', component: ParticipationPage },
  recommendations: { title: 'Recommendations', component: RecommendationsPage },
  organiser: { title: 'Organiser Dashboard', component: OrganiserDashboardPage },
  student: { title: 'Student Dashboard', component: StudentDashboardPage },
}

export default function App({ currentPage, onNavigate }) {
  const { title, component: PageComponent } = pages[currentPage]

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
        <PageComponent title={title} />
      </main>
      <Footer />
    </div>
  )
}
