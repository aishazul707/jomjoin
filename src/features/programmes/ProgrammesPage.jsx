import { useState } from 'react'

const KEY = 'jomjoin.programmes'
const CATEGORIES = ['Workshop', 'Training', 'Volunteering', 'Talk', 'Other']
const MERITS = ['Merit', 'Non-merit']
const EMPTY = { title: '', organiser: '', category: 'Workshop', merit: 'Merit', date: '', time: '', deadline: '', venue: '', description: '' }
const FIELDS = [['title', 'Title'], ['organiser', 'Organiser'], ['date', 'Date', 'date'], ['time', 'Start time', 'time'], ['deadline', 'Registration deadline', 'date'], ['venue', 'Venue']]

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
    <label className="field">
      {all || 'Category'}
      <select name={name} aria-label={name} value={value} onChange={onChange}>
        {all && <option value="">{all}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )

  return (
    <section className="page">
      <h1>Programme Management</h1>
      <p className="page-intro">Create, edit and discover campus programmes with merit classification.</p>

      <form onSubmit={save} className="card form-card">
        <h2>{editingId ? 'Edit programme' : 'Create programme'}</h2>
        <div className="form-grid">
          {FIELDS.map(([name, label, type = 'text']) => (
            <label className="field" key={name}>{label}
              <input name={name} type={type} value={form[name]} onChange={change} required />
            </label>
          ))}
          <label className="field">Category
            <select name="category" value={form.category} onChange={change}>
              {CATEGORIES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="field">Merit type
            <select name="merit" value={form.merit} onChange={change}>
              {MERITS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="field field-wide">Description
            <textarea name="description" value={form.description} onChange={change} required rows={3} />
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editingId ? 'Save changes' : 'Save programme'}</button>
          <button type="button" className="btn btn-ghost" onClick={clear}>Clear</button>
        </div>
      </form>

      <h2 className="section-title">Discover programmes</h2>
      <div className="filter-bar">
        <input type="search" aria-label="search" placeholder="Search title, organiser, venue" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="filter category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((o) => <option key={o}>{o}</option>)}
        </select>
        <select aria-label="filter merit" value={merit} onChange={(e) => setMerit(e.target.value)}>
          <option value="">Merit and non-merit</option>
          {MERITS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {shown.length === 0 && <p className="empty-note">No programmes found.</p>}
      {shown.map((p) => (
        <article key={p.id} className="card programme-card">
          <div className="programme-head">
            <h3>{p.title}</h3>
            <span className={`badge ${p.merit === 'Merit' ? 'badge-merit' : 'badge-nonmerit'}`}>{p.merit}</span>
          </div>
          <p className="programme-meta">{p.category} · {p.date} {p.time}</p>
          <details>
            <summary>View details</summary>
            <p>{p.description}</p>
            <p>Organiser: {p.organiser} · Venue: {p.venue} · Register by: {p.deadline}</p>
          </details>
          <button className="btn btn-ghost" onClick={() => { const { id, ...rest } = p; setForm(rest); setEditingId(id); scrollTo(0, 0) }}>Edit</button>
        </article>
      ))}
    </section>
  )
}
