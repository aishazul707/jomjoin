import { getAllProgrammes } from '../data/programmeStore.js'

export default function DiscoverPage({ title = 'Discover Programmes' }) {
  const programmes = getAllProgrammes()

  return (
    <section className="page">
      <h1>{title}</h1>

      <p className="page-intro">
        Explore campus programmes, discover merit
        opportunities and find activities that match
        your interests.
      </p>

      <div className="card-grid">
        {programmes.map(p => (
          <article className="card" key={p.id}>
            <span className={`badge ${p.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
              {p.merit ? 'Merit' : 'Non-Merit'}
            </span>

            <h2>{p.name}</h2>
            <p>{p.type}</p>
            <p>{p.date} | {p.time}</p>
            <p>{p.location}</p>
            {p.organiser && <p>Organiser: {p.organiser}</p>}
            {p.description && <p>{p.description}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}