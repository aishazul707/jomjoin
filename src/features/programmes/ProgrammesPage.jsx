import { useState } from 'react'

const KEY = 'jomjoin.programmes'
const CATEGORIES = ['Workshop', 'Training', 'Volunteering', 'Talk', 'Other']
const MERITS = ['Merit', 'Non-merit']
const EMPTY = { title: '', organiser: '', category: 'Workshop', merit: 'Merit', date: '', time: '', deadline: '', venue: '', description: '' }
const FIELDS = [['title', 'Title'], ['organiser', 'Organiser'], ['date', 'Date', 'date'], ['time', 'Start time', 'time'], ['deadline', 'Registration deadline', 'date'], ['venue', 'Venue']]
const input = 'w-full rounded-lg border border-[#b99a7a] bg-white p-2'
const button = 'rounded-lg bg-[#800020] px-4 py-2 text-[#fff6e3]'

// Temporary browser storage: replace with Supabase once the table is ready
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export default function ProgrammesPage() {
  const [programmes, setProgrammes] = useState(load)
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [merit, setMerit] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const clear = () => { setForm(EMPTY); setEditingId(null) }

  function save(e) {
    e.preventDefault()
    if (Object.values(form).some((v) => !String(v).trim())) return alert('Please fill in every field.')
    if (form.deadline > form.date) return alert('Registration deadline cannot be after the programme date.')
    const next = editingId
      ? programmes.map((p) => (p.id === editingId ? { ...form, id: editingId } : p))
      : [...programmes, { ...form, id: Date.now() }]
    setProgrammes(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
    clear()
  }

  const shown = programmes
    .filter((p) => `${p.title} ${p.organiser} ${p.venue}`.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((p) => (!category || p.category === category) && (!merit || p.merit === merit))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

  const select = (name, value, onChange, options, all) => (
    <select name={name} aria-label={name} value={value} onChange={onChange} className={input}>
      {all && <option value="">{all}</option>}
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  )

  return (
    <div className="min-h-screen bg-[#fff6e3] text-[#35141c]">
      <header className="bg-[#800020] p-5 text-center text-[#fff6e3]">
        <h1 className="text-3xl font-bold">JomJoin!</h1>
        <p>Find programmes worth joining</p>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 p-4">
        <form onSubmit={save} className="grid gap-3 rounded-xl border border-[#d9c3a5] p-4 sm:grid-cols-2">
          <h2 className="text-xl font-bold text-[#800020] sm:col-span-2">{editingId ? 'Edit programme' : 'Create programme'}</h2>
          {FIELDS.map(([name, label, type = 'text']) => (
            <label key={name}>{label}
              <input name={name} type={type} value={form[name]} onChange={change} required className={input} />
            </label>
          ))}
          <label>Category{select('category', form.category, change, CATEGORIES)}</label>
          <label>Merit type{select('merit', form.merit, change, MERITS)}</label>
          <label className="sm:col-span-2">Description
            <textarea name="description" value={form.description} onChange={change} required className={input} />
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <button className={button}>Save programme</button>
            <button type="button" onClick={clear} className="px-4 text-[#800020] underline">Clear</button>
          </div>
        </form>

        <h2 className="text-xl font-bold text-[#800020]">Discover programmes</h2>
        <div className="grid gap-2 sm:grid-cols-3">
          <input type="search" aria-label="search" placeholder="Search title, organiser, venue" value={search} onChange={(e) => setSearch(e.target.value)} className={input} />
          {select('filter category', category, (e) => setCategory(e.target.value), CATEGORIES, 'All categories')}
          {select('filter merit', merit, (e) => setMerit(e.target.value), MERITS, 'Merit and non-merit')}
        </div>
        {shown.length === 0 && <p>No programmes found.</p>}
        {shown.map((p) => (
          <article key={p.id} className="rounded-lg border-l-8 border-[#800020] bg-white p-4 break-words">
            <h3 className="font-bold text-[#800020]">{p.title}</h3>
            <p>{p.category} · {p.merit} · {p.date} {p.time}</p>
            <details className="my-2">
              <summary>View details</summary>
              <p>{p.description}</p>
              <p>Organiser: {p.organiser} | Venue: {p.venue} | Register by: {p.deadline}</p>
            </details>
            <button className={button} onClick={() => { const { id, ...rest } = p; setForm(rest); setEditingId(id); scrollTo(0, 0) }}>Edit</button>
          </article>
        ))}
      </main>
    </div>
  )
}
