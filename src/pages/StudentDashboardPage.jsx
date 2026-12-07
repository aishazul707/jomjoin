const DEMO_PROGRAMMES = [
  {
    id: 1,
    name: 'AI & Prompt Engineering Bootcamp',
    type: 'Workshop',
    date: '2026-12-14',
    time: '2:00 PM',
    location: 'DK1, FSKTM',
    merit: true,
  },
  {
    id: 2,
    name: 'Campus Sustainability & Tree Planting',
    type: 'Volunteering',
    date: '2026-12-19',
    time: '8:30 AM',
    location: 'UPM Green Zone',
    merit: true,
  },
  {
    id: 3,
    name: 'Frontend UI/UX Design Sprint',
    type: 'Competition',
    date: '2026-12-27',
    time: '9:00 AM',
    location: 'FSKTM Lab',
    merit: false,
  },
]

export default function StudentDashboardPage({ title = 'Student Dashboard' }) {
  const programmes = DEMO_PROGRAMMES
  const meritCount = programmes.filter((p) => Boolean(p.merit)).length

  return (
    <section
      className="page"
      style={{
        backgroundColor: '#FAF6F0',
        color: '#24191C',
        padding: '24px',
        minHeight: '70vh',
      }}
    >
      <h1 style={{ color: '#6B1D2F', marginTop: 0 }}>{title}</h1>
      <p style={{ color: '#63565A' }}>
        Explore campus programmes, merit opportunities, and your participation summary.
      </p>

      <div className="card-grid">
        <article className="card">
          <h2 style={{ color: '#6B1D2F' }}>Programmes to explore</h2>
          <p>{programmes.length} programmes listed</p>
        </article>

        <article className="card">
          <h2 style={{ color: '#5E7A66' }}>Merit programmes</h2>
          <p>{meritCount} programmes offer merit</p>
        </article>

        <article className="card">
          <h2 style={{ color: '#6B1D2F' }}>My activity</h2>
          <p>Your joined programmes will appear here.</p>
        </article>
      </div>

      <h2 style={{ color: '#6B1D2F', marginTop: '24px' }}>Programmes</h2>
      <div className="card-grid">
        {programmes.map((programme) => (
          <article className="card" key={programme.id}>
            <span className={`badge ${programme.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
              {programme.merit ? 'Merit' : 'Non-Merit'}
            </span>
            <h3>{programme.name}</h3>
            <p>{programme.type}</p>
            <p>
              {programme.date} · {programme.time}
            </p>
            <p>{programme.location}</p>
          </article>
        ))}
      </div>
    </section>
  )
}