import { useEffect, useState } from 'react'
import ProgrammeCard from './ProgrammeCard.jsx'
import { rankProgrammes, isDefaultPreferences } from './scoring.js'
import './recommendationList.css'

// Ranks the programme list against preferences and re-renders whenever
// preferences are saved or reset (preferencesKey changes on save/reset).
export default function RecommendationList({ programmes, preferencesKey }) {
  const [preferences, setPreferences] = useState(null)
  const [scheduleVersion, setScheduleVersion] = useState(0)

  useEffect(() => {
    // Read the latest saved preferences from localStorage.
    const stored = window.localStorage.getItem('jomjoin:recommendation-preferences')
    setPreferences(stored ? JSON.parse(stored) : null)
  }, [preferencesKey])

  // Refresh clash warnings when a programme is added to the schedule
  // from any card on this page.
  useEffect(() => {
    const refresh = () => setScheduleVersion((v) => v + 1)
    window.addEventListener('jomjoin:schedule-changed', refresh)
    return () => window.removeEventListener('jomjoin:schedule-changed', refresh)
  }, [])

  if (!programmes || programmes.length === 0) {
    return (
      <div className="card recommendation-empty">
        <p>🔍 No programmes are available right now. Check back soon — new activities are added regularly!</p>
      </div>
    )
  }

  const ranked = rankProgrammes(programmes, preferences || {})
  const isDefault = !preferences || isDefaultPreferences(preferences)

  return (
    <section className="recommendation-list">
      <h2>
        {isDefault
          ? 'Suggested for you'
          : 'Your personalised recommendations'}
      </h2>
      <p className="recommendation-caption">
        {isDefault
          ? 'Based on general suggestions — save your preferences above for personalised matches.'
          : 'Ranked by how well each programme fits your saved preferences.'}
      </p>
      <div className="card-grid">
        {ranked.map(({ programme, score, explanations, label }) => (
          <ProgrammeCard
            key={programme.id ?? `${programme.name}-${programme.date}`}
            programme={programme}
            score={score}
            label={label}
            explanations={explanations}
            scheduleVersion={scheduleVersion}
          />
        ))}
      </div>
    </section>
  )
}
