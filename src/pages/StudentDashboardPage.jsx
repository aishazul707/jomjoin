import { loadSchedule } from '../features/recommendation/scheduleStorage.js'
import { getAllProgrammes } from '../data/programmeStore.js'

export default function StudentDashboardPage() {
  const schedule = loadSchedule()
  const programmes = getAllProgrammes()
  const joined = schedule.programmes
  const merit = joined.filter(p => p.merit).length

  return (
    <section className="page">
      <h1>Student Dashboard</h1>

      <p className="page-intro">
        Welcome to JomJoin! Manage your campus activities
        and make the most of your student journey.
      </p>

      <div className="card-grid">
        <article className="card">
          <h2>Available Programmes</h2>
          <h1>{programmes.length}</h1>
          <p>Explore campus opportunities</p>
        </article>

        <article className="card">
          <h2>Scheduled Programmes</h2>
          <h1>{joined.length}</h1>
          <p>Programmes in your schedule</p>
        </article>

        <article className="card">
          <h2>Merit Opportunities</h2>
          <h1>{merit}</h1>
          <p>Merit programmes scheduled</p>
        </article>

        <article className="card">
          <h2>Personal Commitments</h2>
          <h1>{schedule.commitments.length}</h1>
          <p>Classes, meetings and other activities</p>
        </article>
      </div>

      <h2>My Planned Programmes</h2>

      <div className="card-grid">
        {joined.length === 0 ? (
          <article className="card">
            <p>No programmes scheduled yet.</p>
          </article>
        ) : (
          joined.map(p => (
            <article className="card" key={p.id}>
              <span className={`badge ${p.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
                {p.merit ? 'Merit' : 'Non-Merit'}
              </span>
              <h2>{p.name}</h2>
              <p>{p.date} | {p.start}</p>
              <p>{p.location}</p>
            </article>
          ))
        )}
      </div>
    </section>
  )
}