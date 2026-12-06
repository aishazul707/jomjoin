// Pure clash-detection helpers for JomJoin! schedules.
// Times are stored as "H:MM AM/PM" or "HH:MM" strings; this module parses
// them into minutes-since-midnight so overlap checks stay simple.

export function timeToMinutes(time) {
  if (typeof time !== 'string') return null
  const match = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i)
  if (!match) return null
  let hour = Number(match[1])
  const minute = Number(match[2] || 0)
  const meridiem = match[3]?.toLowerCase()
  if (hour > 23 || minute > 59) return null
  if (meridiem === 'am') {
    if (hour === 12) hour = 0
  } else if (meridiem === 'pm') {
    if (hour !== 12) hour += 12
  }
  return hour * 60 + minute
}

// Programmes in the shared data have no end time — assume 1 hour (prototype).
export const ASSUMED_DURATION_MINUTES = 60
export const ASSUMED_DURATION_NOTE = 'End time assumed (1 hour)'

export function assumedEndTime(startTime) {
  const start = timeToMinutes(startTime)
  if (start === null) return null
  const end = start + ASSUMED_DURATION_MINUTES
  const hour = Math.floor(end / 60) % 24
  const minute = end % 60
  const meridiem = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 === 0 ? 12 : hour % 12
  return `${displayHour}:${String(minute).padStart(2, '0')} ${meridiem}`
}

// Validates a commitment's times. Returns null when valid, otherwise a
// human-readable error message.
export function validateTimes(startDate, startTime, endTime) {
  const start = timeToMinutes(startTime)
  const end = timeToMinutes(endTime)
  if (start === null) return 'Please enter a valid start time (e.g. 9:00 AM).'
  if (end === null) return 'Please enter a valid end time (e.g. 11:00 AM).'
  if (!startDate) return 'Please choose a date.'
  if (end <= start) return 'End time must be later than start time.'
  return null
}

// Two intervals on the same date overlap when each starts before the other
// ends. Adjacent activities (end == start) do NOT clash.
export function intervalsOverlap(dateA, startA, endA, dateB, startB, endB) {
  if (dateA !== dateB) return false
  const aStart = timeToMinutes(startA)
  const aEnd = timeToMinutes(endA)
  const bStart = timeToMinutes(startB)
  const bEnd = timeToMinutes(endB)
  if ([aStart, aEnd, bStart, bEnd].some((v) => v === null)) return false
  return aStart < bEnd && bStart < aEnd
}

// Returns the schedule entries that clash with the given interval, each
// annotated with the overlapping time window.
export function findClashes(date, startTime, endTime, scheduleEntries) {
  if (!Array.isArray(scheduleEntries)) return []
  return scheduleEntries
    .filter((entry) => intervalsOverlap(date, startTime, endTime, entry.date, entry.start, entry.end))
    .map((entry) => ({
      ...entry,
      clashWindow: `${laterStart(startTime, entry.start)} – ${earlierEnd(endTime, entry.end)}`,
    }))
}

function laterStart(a, b) {
  return timeToMinutes(a) >= timeToMinutes(b) ? a : b
}

function earlierEnd(a, b) {
  return timeToMinutes(a) <= timeToMinutes(b) ? a : b
}
