const navItems = [
  { id: 'discover', label: 'Discover' },
  { id: 'schedule', label: 'My Schedule' },
  { id: 'participation', label: 'My Participation' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'organiser', label: 'Organiser Dashboard' },
  { id: 'student', label: 'Student Dashboard' },
]

export default function Navbar({ currentPage, onNavigate }) {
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
      </ul>
    </nav>
  )
}
