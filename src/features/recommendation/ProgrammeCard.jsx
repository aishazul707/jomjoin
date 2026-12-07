import { meritBadge } from '../../data/programmes.js'
import { findClashes, assumedEndTime, ASSUMED_DURATION_NOTE } from './clash.js'
import { allScheduleEntries, loadSchedule, addProgramme } from './scheduleStorage.js'
import './programmeCard.css'

export default function ProgrammeCard({ programme, score: rawScore, label, explanations, scheduleVersion }) {
  const score = Math.round(rawScore)

  // Clash warnings are display-only: the preference match score is untouched.
  // Programmes have no end time in the shared data — assumed 1 hour (prototype).
  const schedule = scheduleVersion === undefined ? null : loadSchedule()
  const clashes = schedule
    ? findClashes(
        programme.date,
        programme.time,
        assumedEndTime(programme.time) || programme.time,
        allScheduleEntries(schedule).filter((entry) => entry.programmeId !== programme.id),
      )
    : []

  const alreadyScheduled = schedule
    ? schedule.programmes.some((item) => item.programmeId === programme.id)
    : false

  const handleAdd = () => {
    const { duplicate } = addProgramme(programme)
    if (!duplicate) {
      // Notify SchedulePage (even on other routes) to refresh from storage.
      window.dispatchEvent(new CustomEvent('jomjoin:schedule-changed'))
    }
  }

  return (
    <article className="card programme-card">
      <div className="programme-card-header">
        <span className={`badge ${programme.merit ? 'badge-merit' : 'badge-nonmerit'}`}>
          {meritBadge(programme.merit)}
        </span>
        <span className={`match-label match-${label.toLowerCase().replace(' ', '-')}`}>
          {label}
        </span>
      </div>
      <h3>{programme.name || 'Untitled programme'}</h3>
      <p>{programme.type || 'Type not stated'}</p>
      <p>{programme.date || 'Date TBA'} · {programme.time || 'Time TBA'}</p>
      <p>{programme.location || 'Location TBA'}</p>

      <div className="match-score">
        <div
          className="match-score-bar"
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Match score ${score}%`}
        >
          <div className="match-score-fill" style={{ width: `${score}%` }} />
        </div>
        <span className="match-score-number">{score}% match</span>
      </div>

      {explanations.length > 0 ? (
        <ul className="match-explanations">
          {explanations.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      ) : (
        <p className="match-explanations-none">
          No criteria matched — shown for completeness.
        </p>
      )}

      {clashes.length > 0 && (
        <div className="card-clash-warning" role="alert">
          <strong>⚠ Time clash with your schedule</strong>
          <ul>
            {clashes.map((clash) => (
              <li key={clash.id}>
                Overlaps with “{clash.title || clash.name}” ({clash.clashWindow})
              </li>
            ))}
          </ul>
          <p className="assumed-note">{ASSUMED_DURATION_NOTE} used for programme end time.</p>
        </div>
      )}

      {scheduleVersion !== undefined && (
        alreadyScheduled ? (
          <button type="button" className="btn-card-scheduled" disabled>
            ✓ In your schedule
          </button>
        ) : (
          <button type="button" className="btn-card-add" onClick={handleAdd}>
            + Add to Schedule
          </button>
        )
      )}
    </article>
  )
}
