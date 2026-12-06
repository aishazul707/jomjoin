import { useState } from 'react'
import PreferencesPanel from '../features/recommendation/PreferencesPanel.jsx'
import RecommendationList from '../features/recommendation/RecommendationList.jsx'
import { sampleProgrammes } from '../data/programmes.js'

export default function RecommendationsPage({ title }) {
  // Bumped on save/reset so the recommendation list re-reads localStorage.
  const [preferencesVersion, setPreferencesVersion] = useState(0)

  return (
    <section className="page">
      <h1>{title}</h1>
      <p className="page-intro">
        Suggested programmes based on your interests and schedule. Set your preferences and
        we&apos;ll rank every programme for you.
      </p>
      <PreferencesPanel onPreferencesChanged={() => setPreferencesVersion((v) => v + 1)} />
      <RecommendationList
        programmes={sampleProgrammes}
        preferencesKey={preferencesVersion}
      />
    </section>
  )
}
