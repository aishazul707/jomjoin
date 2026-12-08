import { loadSchedule } from '../features/recommendation/scheduleStorage.js'

export default function ParticipationPage({ title = 'My Participation' }) {
  const programmes = loadSchedule().programmes
  const meritCount = programmes.filter(p => p.merit).length

  return (
    <section className="page">
      <h1>{title}</h1>

      <p className="page-intro">
        Track your planned campus participation and merit opportunities.
      </p>

      <div className="card-grid">
        <article className="card">
          <h2>Planned Programmes</h2>
          <h1>{programmes.length}</h1>
        </article>

        <article className="card">
          <h2>Merit Opportunities</h2>
          <h1>{meritCount}</h1>
        </article>

        <article className="card">
          <h2>Non-Merit Programmes</h2>
          <h1>{programmes.length - meritCount}</h1>
        </article>
      </div>

      <h2 className="section-title">My Programmes</h2>

      {programmes.length === 0 && (
        <article className="card">
          <p>No programmes added yet.</p>
          <p>Explore Recommendations to start planning your participation.</p>
        </article>
      )}

      <div className="card-grid">
        {programmes.map(p => (
          <article className="card" key={p.id}>
            <span className={`badge ${p.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
              {p.merit ? 'Merit' : 'Non-Merit'}
            </span>

            <h2>{p.name}</h2>
            <p>{p.type}</p>
            <p>{p.date} | {p.start}</p>
            <p>{p.location}</p>
            <p><strong>Status:</strong> Planned</p>
          </article>
        ))}
      </div>
    </section>
  )
}