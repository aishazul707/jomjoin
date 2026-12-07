import './chipGroup.css'

// A row of selectable pill chips. Used for multi-select (categories, days)
// and single-select (merit, time) groups alike.
export default function ChipGroup({ legend, options, selected, onToggle, multiSelect = true }) {
  const toggle = (option) => {
    if (!multiSelect) {
      onToggle(option === selected ? '' : option)
      return
    }
    onToggle(
      selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option],
    )
  }

  return (
    <fieldset className="chip-group">
      <legend className="chip-group-label">{legend}</legend>
      <div className="chip-row" role="group" aria-label={legend}>
        {options.map((option) => {
          const isSelected = multiSelect ? selected.includes(option) : selected === option
          return (
            <button
              key={option}
              type="button"
              className={isSelected ? 'chip chip-selected' : 'chip'}
              aria-pressed={isSelected}
              onClick={() => toggle(option)}
            >
              {option}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
