import { useEffect, useState } from 'react'
import ChipGroup from './ChipGroup.jsx'
import {
  categories,
  meritOptions,
  daysOfWeek,
  timePreferences,
  goals,
  defaultPreferences,
  loadPreferences,
  savePreferences,
  clearPreferences,
} from './preferenceConfig.js'
import './preferencesPanel.css'

export default function PreferencesPanel({ onPreferencesChanged = () => {} }) {
  const [preferences, setPreferences] = useState(defaultPreferences)
  const [savedMessage, setSavedMessage] = useState('')

  // Load any previously saved preferences once, when the panel mounts.
  useEffect(() => {
    setPreferences(loadPreferences())
  }, [])

  // Auto-dismiss the confirmation after a few seconds.
  useEffect(() => {
    if (!savedMessage) return undefined
    const timer = setTimeout(() => setSavedMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [savedMessage])

  const setField = (field) => (value) =>
    setPreferences((current) => ({ ...current, [field]: value }))

  const handleSave = () => {
    savePreferences(preferences)
    setSavedMessage('Preferences saved! Your recommendations will use these from now on.')
    onPreferencesChanged()
  }

  const handleReset = () => {
    setPreferences({ ...defaultPreferences })
    clearPreferences()
    setSavedMessage('Preferences have been reset.')
    onPreferencesChanged()
  }

  return (
    <section className="card preferences-panel">
      <h2>Tell us what you&apos;re looking for</h2>
      <p className="panel-intro">
        Pick your preferences below and we&apos;ll match you with the right programmes.
      </p>

      {savedMessage && (
        <p className="save-confirmation" role="status">
          ✓ {savedMessage}
        </p>
      )}

      <ChipGroup
        legend="Preferred programme categories"
        options={categories}
        selected={preferences.categories}
        onToggle={setField('categories')}
      />

      <ChipGroup
        legend="Merit preference"
        options={meritOptions}
        selected={preferences.merit}
        onToggle={setField('merit')}
        multiSelect={false}
      />

      <ChipGroup
        legend="Available days"
        options={daysOfWeek}
        selected={preferences.days}
        onToggle={setField('days')}
      />

      <ChipGroup
        legend="Preferred time"
        options={timePreferences}
        selected={preferences.time}
        onToggle={setField('time')}
        multiSelect={false}
      />

      <ChipGroup
        legend="Main goal"
        options={goals}
        selected={preferences.goal}
        onToggle={setField('goal')}
        multiSelect={false}
      />

      <div className="panel-actions">
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          Save Preferences
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Reset Preferences
        </button>
      </div>
    </section>
  )
}
