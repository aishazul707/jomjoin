import { sampleProgrammes } from '../data/programmes.js'

const THEME = {
  burgundy: '#6B1D2F',
  cream: '#FAF6F0',
  creamCard: '#FFFFFF',
  creamBorder: '#E6DDD0',
  sage: '#5E7A66',
  sageSoft: '#EAF0EC',
  textMain: '#24191C',
  textMuted: '#63565A',
}

export default function StudentDashboardPage({ title = 'Student Dashboard' }) {
  const programmes = Array.isArray(sampleProgrammes) ? sampleProgrammes : []
  const meritProgrammes = programmes.filter((programme) => Boolean(programme.merit))
  const meritCount = meritProgrammes.length

  return (
    <section
      className="page"
      style={{
        backgroundColor: THEME.cream,
        color: THEME.textMain,
        padding: '24px',
        borderRadius: '12px',
      }}
    >
      <h1 style={{ color: THEME.burgundy, marginTop: 0 }}>{title}</h1>
      <p className="page-intro" style={{ color: THEME.textMuted }}>
        Explore campus programmes, track merit opportunities, and review your participation.
      </p>

      <div className="card-grid">
        <article
          className="card"
          style={{
            backgroundColor: THEME.creamCard,
            border: `1px solid ${THEME.creamBorder}`,
          }}
        >
          <h2 style={{ color: THEME.burgundy }}>Programmes to explore</h2>
          <p>{programmes.length} programmes listed</p>
        </article>

        <article
          className="card"
          style={{
            backgroundColor: THEME.creamCard,
            border: `1px solid ${THEME.creamBorder}`,
          }}
        >
          <h2 style={{ color: THEME.sage }}>Merit programmes</h2>
          <p>{meritCount} programmes offer merit</p>
        </article>

        <article
          className="card"
          style={{
            backgroundColor: THEME.creamCard,
            border: `1px solid ${THEME.creamBorder}`,
          }}
        >
          <h2 style={{ color: THEME.burgundy }}>My activity</h2>
          <p>Your joined programmes can be shown here later.</p>
        </article>
      </div>

      <h2 style={{ color: THEME.burgundy, marginTop: '24px' }}>Programmes</h2>
      <div className="card-grid">
        {programmes.map((programme, index) => {
          const isMerit = Boolean(programme.merit)
          return (
            <article
              className="card"
              key={programme.id ?? `${programme.name ?? 'prog'}-${index}`}
              style={{
                backgroundColor: THEME.creamCard,
                border: `1px solid ${THEME.creamBorder}`,
              }}
            >
              <span
                className={`badge ${isMerit ? 'badge-merit' : 'badge-nonmerit'}`}
                style={{
                  backgroundColor: isMerit ? THEME.sageSoft : '#F6ECEE',
                  color: isMerit ? THEME.sage : THEME.burgundy,
                }}
              >
                {isMerit ? 'Merit' : 'Non-Merit'}
              </span>
              <h3>{programme.name}</h3>
              <p>{programme.type}</p>
              <p>
                {programme.date} · {programme.time}
              </p>
              <p>{programme.location}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}