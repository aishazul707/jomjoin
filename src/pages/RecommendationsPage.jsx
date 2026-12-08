import { useState } from 'react'
import PreferencesPanel from '../features/recommendation/PreferencesPanel.jsx'
import RecommendationList from '../features/recommendation/RecommendationList.jsx'
import { getAllProgrammes } from '../data/programmeStore.js'

export default function RecommendationsPage({ title }) {
  const [preferencesVersion, setPreferencesVersion] = useState(0)

  return (
    <section className="page">
      <h1>{title}</h1>

      <p className="page-intro">
        Suggested programmes based on your interests
        and schedule. Set your preferences and discover
        your best matches.
      </p>

      <PreferencesPanel
        onPreferencesChanged={() =>
          setPreferencesVersion(v => v + 1)
        }
      />

      <RecommendationList
        programmes={getAllProgrammes()}
        preferencesKey={preferencesVersion}
      />
    </section>
  )
}