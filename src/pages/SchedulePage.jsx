import { useEffect, useState } from 'react'
import {
  loadSchedule,
  addCommitment,
  removeCommitment,
  removeScheduledProgramme,
  allScheduleEntries,
  sortChronologically,
} from '../features/recommendation/scheduleStorage.js'
import { validateTimes, findClashes, ASSUMED_DURATION_NOTE } from '../features/recommendation/clash.js'
import './schedulePage.css'

export default function SchedulePage({ title }) {
  const [schedule, setSchedule] = useState({ commitments: [], programmes: [] })
  const [form, setForm] = useState({ title: '', date: '', start: '', end: '' })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    setSchedule(loadSchedule())
    // Programmes added from the Recommendations page trigger this event.
    const refresh = () => setSchedule(loadSchedule())
    window.addEventListener('jomjoin:schedule-changed', refresh)
    return () => window.removeEventListener('jomjoin:schedule-changed', refresh)
  }, [])

  const refresh = (next) => setSchedule({ ...next })

  const setField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }))

  const handleAddCommitment = (event) => {
    event.preventDefault()
    const validationError = validateTimes(form.date, form.start, form.end)
    if (!form.title.trim()) {
      setError('Please give your commitment a title.')
      return
    }
    if (validationError) {
      setError(validationError)
      return
    }
    setError('')
    refresh(addCommitment({ title: form.title.trim(), date: form.date, start: form.start, end: form.end }))
    setForm({ title: '', date: '', start: '', end: '' })
    setNotice('Commitment added to your schedule.')
    setTimeout(() => setNotice(''), 3000)
  }

  const handleRemoveCommitment = (id) => {
    refresh(removeCommitment(id))
    setNotice('Commitment removed.')
    setTimeout(() => setNotice(''), 3000)
  }

  const handleRemoveProgramme = (id) => {
    refresh(removeScheduledProgramme(id))
    setNotice('Programme removed from your schedule.')
    setTimeout(() => setNotice(''), 3000)
  }

  const entries = sortChronologically(allScheduleEntries(schedule))

  return (
    <section className="page">
      <h1>{title}</h1>
      <p className="page-intro">
        Add your classes, meetings and other commitments, then see everything in one timeline.
        Programmes you add from recommendations appear here too.
      </p>

      {notice && <p className="schedule-notice" role="status">✓ {notice}</p>}

      <form className="card commitment-form" onSubmit={handleAddCommitment}>
        <h2>Add a personal commitment</h2>
        {error && <p className="schedule-error" role="alert">{error}</p>}
        <div className="form-grid">
          <label className="form-field form-field-title">
            Title
            <input
              type="text"
              value={form.title}
              onChange={setField('title')}
              placeholder="e.g. STAT class"
              required
            />
          </label>
          <label className="form-field">
            Date
            <input type="date" value={form.date} onChange={setField('date')} required />
          </label>
          <label className="form-field">
            Start time
            <input type="time" value={form.start} onChange={setField('start')} required />
          </label>
          <label className="form-field">
            End time
            <input type="time" value={form.end} onChange={setField('end')} required />
          </label>
        </div>
        <button type="submit" className="btn btn-primary">Add Commitment</button>
      </form>

      <div className="schedule-section">
        <h2>My schedule</h2>
        {entries.length === 0 ? (
          <div className="card card-placeholder">
            <p>🗓️ Nothing scheduled yet. Add a commitment or save a programme from Recommendations.</p>
          </div>
        ) : (
          <ul className="schedule-list">
            {entries.map((entry) => {
              const clashes = findClashes(entry.date, entry.start, entry.end, entries.filter((e) => e.id !== entry.id))
              return (
                <li key={entry.id} className="card schedule-item">
                  <div className="schedule-item-header">
                    <div>
                      <h3>{entry.title || entry.name}</h3>
                      <p>{entry.date} · {entry.start} – {entry.end}</p>
                      {'assumed' in entry && entry.assumed && (
                        <p className="assumed-note">⚠ {ASSUMED_DURATION_NOTE}</p>
                      )}
                    </div>
                    <div className="schedule-item-meta">
                      {entry.programmeId ? (
                        <span className="badge badge-merit">Programme</span>
                      ) : (
                        <span className="badge badge-nonmerit">Commitment</span>
                      )}
                      <button
                        type="button"
                        className="btn-remove"
                        onClick={() =>
                          entry.programmeId ? handleRemoveProgramme(entry.id) : handleRemoveCommitment(entry.id)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  {clashes.length > 0 && (
                    <div className="clash-warning" role="alert">
                      <strong>⚠ Clash detected</strong>
                      <ul>
                        {clashes.map((clash) => (
                          <li key={clash.id}>
                            Overlaps with “{clash.title || clash.name}” ({clash.clashWindow})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
