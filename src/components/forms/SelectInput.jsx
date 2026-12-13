import Icon from "../icons/Icon";

// Native <select> styled as a rounded field with optional leading icon.
export default function SelectInput({ icon, invalid = false, loading = false, className = "", children, ...rest }) {
  return (
    <div className="relative">
      {icon && <Icon name={icon} className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-indigo" />}
      <select className={`h-12 w-full appearance-none rounded-full border bg-mist ${icon ? "pl-11" : "pl-5"} pr-11 text-[15px] font-medium text-ink outline-none transition focus:border-nile focus:bg-white focus:ring-2 focus:ring-nile/30 disabled:opacity-70 ${invalid ? "border-red-400" : "border-line"} ${className}`} {...rest}>{children}</select>
      <Icon name={loading ? "refresh" : "chevron-down"} className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted ${loading ? "animate-spin" : ""}`} />
    </div>
  );
}
