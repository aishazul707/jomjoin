// Weighted recommendation engine for JomJoin!
// Scoring: category 30, merit 25, day 20, time 15, goal 10 → max 100.
//
// Assumptions (documented for the team):
// - The shared programme data has no day-of-week field, so the day is derived
//   from the programme `date`. Invalid/missing dates earn no day points.
// - The shared programme data has no time-of-day field, so Morning/Afternoon/
//   Evening is derived from the programme `time` string. Missing times earn
//   no time points.
// - "Main goal" is mapped onto programme traits: Collect Merit → merit
//   programmes; Develop Skills → Workshop/Training; Gain Experience →
//   Volunteering/Competition/Leadership; Explore Interests is unrestricted.
// - Unrestricted preferences (Both, Any Time, empty categories/days) earn
//   HALF their points so unrestricted users still get a sensible ranking,
//   without every programme scoring 100%.
// - Missing programme data never falsely awards points (rule 9).

export const SCORE_WEIGHTS = {
  category: 30,
  merit: 25,
  day: 20,
  time: 15,
  goal: 10,
}

const GOAL_TYPES = {
  'Develop Skills': ['Workshop', 'Training'],
  'Gain Experience': ['Volunteering', 'Competition', 'Leadership'],
}

const DAYS_SHORT = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function deriveDay(programme) {
  if (!programme || typeof programme.date !== 'string') return null
  const parsed = new Date(programme.date)
  if (Number.isNaN(parsed.getTime())) return null
  return DAYS_SHORT[parsed.getDay()]
}

function deriveTimeSlot(programme) {
  if (!programme || typeof programme.time !== 'string') return null
  const match = programme.time.match(/(\d{1,2})/)
  if (!match) return null
  const hour = Number(match[1])
  const isPM = /pm/i.test(programme.time)
  const hour24 = isPM && hour < 12 ? hour + 12 : hour
  if (hour24 < 12) return 'Morning'
  if (hour24 < 17) return 'Afternoon'
  return 'Evening'
}

function matchesGoal(programme, goal) {
  if (!goal) return null // no goal set → unrestricted (half points)
  if (goal === 'Explore Interests') return null
  if (goal === 'Collect Merit') return programme.merit === true
  const wanted = GOAL_TYPES[goal] || []
  return wanted.includes(programme.type)
}

// Returns { score, explanations } for one programme against saved preferences.
export function computeMatchScore(programme, preferences) {
  const explanations = []
  let score = 0
  if (!programme || typeof programme !== 'object') return { score: 0, explanations }

  // Category (30)
  const chosenCategories = Array.isArray(preferences?.categories) ? preferences.categories : []
  if (chosenCategories.length === 0) {
    score += SCORE_WEIGHTS.category / 2 // unrestricted
  } else if (chosenCategories.includes(programme.type)) {
    score += SCORE_WEIGHTS.category
    explanations.push('Matches your preferred category')
  }

  // Merit (25)
  const meritPref = preferences?.merit
  if (!meritPref || meritPref === 'Both') {
    score += SCORE_WEIGHTS.merit / 2
  } else if (
    (meritPref === 'Merit' && programme.merit === true) ||
    (meritPref === 'Non-Merit' && programme.merit === false)
  ) {
    score += SCORE_WEIGHTS.merit
    explanations.push(meritPref === 'Merit' ? 'Offers merit points' : 'A non-merit programme, as you prefer')
  }

  // Available day (20)
  const chosenDays = Array.isArray(preferences?.days) ? preferences.days : []
  const programmeDay = deriveDay(programme)
  if (chosenDays.length === 0) {
    score += SCORE_WEIGHTS.day / 2
  } else if (programmeDay && chosenDays.includes(programmeDay)) {
    score += SCORE_WEIGHTS.day
    explanations.push(`Available on your selected day (${programmeDay})`)
  }

  // Preferred time (15)
  const timePref = preferences?.time
  const programmeSlot = deriveTimeSlot(programme)
  if (!timePref || timePref === 'Any Time') {
    score += SCORE_WEIGHTS.time / 2
  } else if (programmeSlot && programmeSlot === timePref) {
    score += SCORE_WEIGHTS.time
    explanations.push(`Fits your preferred ${timePref.toLowerCase()} timing`)
  }

  // Main goal (10)
  const goalMatch = matchesGoal(programme, preferences?.goal)
  if (goalMatch === null) {
    score += SCORE_WEIGHTS.goal / 2
  } else if (goalMatch) {
    score += SCORE_WEIGHTS.goal
    explanations.push(`Supports your goal: ${preferences.goal}`)
  }

  return { score: Math.min(score, 100), explanations }
}

export function matchLabel(score) {
  if (score >= 80) return 'Highly Recommended'
  if (score >= 50) return 'Good Match'
  return 'Low Match'
}

// Rank all programmes for the given preferences, highest score first.
export function rankProgrammes(programmes, preferences) {
  return programmes
    .map((programme) => {
      const { score, explanations } = computeMatchScore(programme, preferences)
      return { programme, score, explanations, label: matchLabel(score) }
    })
    .sort((a, b) => b.score - a.score)
}

// True when the user has not personalised anything yet (rule 10).
export function isDefaultPreferences(preferences) {
  return Boolean(preferences) &&
    (!Array.isArray(preferences.categories) || preferences.categories.length === 0) &&
    (!Array.isArray(preferences.days) || preferences.days.length === 0) &&
    (!preferences.goal) &&
    (!preferences.merit || preferences.merit === 'Both') &&
    (!preferences.time || preferences.time === 'Any Time')
}
