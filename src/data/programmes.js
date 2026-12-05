// Shared placeholder data. Each team member can extend their own page using this shape.

export const programmeTypes = ['Workshop', 'Training', 'Volunteering', 'Competition', 'Other']

export const sampleProgrammes = [
  {
    id: 'p1',
    name: 'Resume Building Workshop',
    type: 'Workshop',
    merit: true,
    date: '2026-12-10',
    time: '2:00 PM',
    location: 'DK6, Faculty of Computer Science',
  },
  {
    id: 'p2',
    name: 'Campus Clean-Up Drive',
    type: 'Volunteering',
    merit: false,
    date: '2026-12-12',
    time: '9:00 AM',
    location: 'Main Gate, UPM',
  },
  {
    id: 'p3',
    name: 'Hackathon Bootcamp: Intro to Git',
    type: 'Training',
    merit: true,
    date: '2026-12-14',
    time: '10:00 AM',
    location: 'MAEPS Hall',
  },
]

export const meritBadge = (isMerit) => (isMerit ? 'Merit' : 'Non-Merit')
