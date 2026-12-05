import { sampleProgrammes } from '../data/programmes.js'

export default function DiscoverPage({ title }) {
  return (
    <section className="page">
      <h1>{title}</h1>
      <p className="page-intro">
        Browse merit and non-merit programmes across campus. Placeholder layout — each of you
        can build on this independently.
      </p>
      <div className="card-grid">
        {sampleProgrammes.map((p) => (
          <article className="card" key={p.id}>
            <span className={`badge ${p.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
              {p.merit ? 'Merit' : 'Non-Merit'}
            </span>
            <h2>{p.name}</h2>
            <p>{p.type}</p>
            <p>{p.date} · {p.time}</p>
            <p>{p.location}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
