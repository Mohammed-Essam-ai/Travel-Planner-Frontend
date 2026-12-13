import Icon from "../icons/Icon";

export function Checkbox({ checked, onChange, label, disabled, className = "" }) {
  return (
    <label className={`flex min-h-[28px] cursor-pointer items-center gap-2.5 text-sm text-body ${disabled ? "opacity-60" : ""} ${className}`}>
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} disabled={disabled} />
      <span className="flex h-5 w-5 items-center justify-center rounded-md border-2 border-[#aab6e6] bg-white text-white transition peer-checked:border-indigo peer-checked:bg-indigo peer-focus-visible:ring-2 peer-focus-visible:ring-nile"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.5} /></span>
      {label}
    </label>
  );
}

export function Toggle({ checked, onChange, label, disabled, icon }) {
  return (
    <label className={`flex items-center justify-between gap-3 text-sm font-semibold text-ink ${disabled ? "opacity-60" : "cursor-pointer"}`}>
      <span className="flex items-center gap-2">{icon && <Icon name={icon} className="h-4 w-4 text-teal-verified" />}{label}</span>
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={onChange} disabled={disabled} />
      <span className="relative h-6 w-11 rounded-full bg-[#c5cdee] transition peer-checked:bg-teal-verified peer-focus-visible:ring-2 peer-focus-visible:ring-nile after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
    </label>
  );
}

// Segmented switch, e.g. Login | Register. options: [{ value, label }]
export function SegmentedTabs({ value, onChange, options, label }) {
  return (
    <div role="tablist" aria-label={label} className="grid rounded-full bg-mist p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={value === o.value} type="button" onClick={() => onChange(o.value)}
          className={`min-h-[40px] rounded-full text-sm font-bold transition ${value === o.value ? "bg-white text-indigo shadow-soft" : "text-muted hover:text-ink"}`}>{o.label}</button>
      ))}
    </div>
  );
}
