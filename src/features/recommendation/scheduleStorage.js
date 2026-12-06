// Shared schedule storage — the single source of truth for both SchedulePage
// and RecommendationsPage. One localStorage key holds commitments and the
// programmes a student has added to their schedule.

import { assumedEndTime, timeToMinutes } from './clash.js'

const STORAGE_KEY = 'jomjoin:schedule'

// schedule = { commitments: [{id, title, date, start, end}], programmes: [{id, programmeId, name, date, start, end, assumed}] }

export function loadSchedule() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { commitments: [], programmes: [] }
    const parsed = JSON.parse(raw)
    return {
      commitments: Array.isArray(parsed.commitments) ? parsed.commitments : [],
      programmes: Array.isArray(parsed.programmes) ? parsed.programmes : [],
    }
  } catch {
    return { commitments: [], programmes: [] }
  }
}

export function saveSchedule(schedule) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule))
}

export function allScheduleEntries(schedule) {
  return [...(schedule?.commitments || []), ...(schedule?.programmes || [])]
}

export function addCommitment(commitment) {
  const schedule = loadSchedule()
  schedule.commitments.push({ ...commitment, id: crypto.randomUUID() })
  saveSchedule(schedule)
  return schedule
}

export function removeCommitment(id) {
  const schedule = loadSchedule()
  schedule.commitments = schedule.commitments.filter((item) => item.id !== id)
  saveSchedule(schedule)
  return schedule
}

export function isProgrammeScheduled(programmeId) {
  return loadSchedule().programmes.some((item) => item.programmeId === programmeId)
}

// Prevents duplicates (matching by programmeId) and applies the assumed
// one-hour end time for programmes without one.
export function addProgramme(programme) {
  const schedule = loadSchedule()
  if (schedule.programmes.some((item) => item.programmeId === programme.id)) {
    return { schedule, duplicate: true }
  }
  schedule.programmes.push({
    id: crypto.randomUUID(),
    programmeId: programme.id,
    name: programme.name,
    date: programme.date,
    start: programme.time,
    end: assumedEndTime(programme.time),
    assumed: true,
    type: programme.type,
    merit: programme.merit,
    location: programme.location,
  })
  saveSchedule(schedule)
  return { schedule, duplicate: false }
}

export function removeScheduledProgramme(id) {
  const schedule = loadSchedule()
  schedule.programmes = schedule.programmes.filter((item) => item.id !== id)
  saveSchedule(schedule)
  return schedule
}

// Chronological order: date first, then start time.
export function sortChronologically(entries) {
  return [...entries].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1
    return timeToMinutes(a.start) - timeToMinutes(b.start)
  })
}
