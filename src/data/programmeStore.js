import { sampleProgrammes } from './programmes.js'

export function getAllProgrammes() {
  let saved = []

  try {
    saved = JSON.parse(
      localStorage.getItem('jomjoin.programmes')
    ) || []
  } catch {
    saved = []
  }

  const created = saved.map(p => ({
    id: `created-${p.id}`,
    name: p.title,
    type: p.category,
    date: p.date,
    time: p.time,
    location: p.venue,
    merit: p.merit === 'Merit',
    organiser: p.organiser,
    description: p.description,
    deadline: p.deadline,
  }))

  return [...sampleProgrammes, ...created]
}
