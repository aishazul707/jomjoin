// Configuration for the Smart Recommendation preference form.
// Owned by the recommendation feature — other pages should not import from here.

export const categories = [
  'Workshop',
  'Volunteering',
  'Training',
  'Competition',
  'Leadership',
  'Others',
]

export const meritOptions = ['Merit', 'Non-Merit', 'Both']

export const daysOfWeek = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export const timePreferences = ['Morning', 'Afternoon', 'Evening', 'Any Time']

export const goals = [
  'Collect Merit',
  'Develop Skills',
  'Gain Experience',
  'Explore Interests',
]

export const defaultPreferences = {
  categories: [],
  merit: 'Both',
  days: [],
  time: 'Any Time',
  goal: '',
}

const STORAGE_KEY = 'jomjoin:recommendation-preferences'

export function loadPreferences() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultPreferences }
    // Merge with defaults so newly added options never break saved data.
    return { ...defaultPreferences, ...JSON.parse(raw) }
  } catch {
    return { ...defaultPreferences }
  }
}

export function savePreferences(preferences) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
}

export function clearPreferences() {
  window.localStorage.removeItem(STORAGE_KEY)
}
