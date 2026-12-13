import Icon from "../icons/Icon";

const tones = {
  soft: "bg-chip text-[#2a3fa8]",
  outline: "border border-line bg-white text-[#2a3fa8] hover:bg-mist",
  active: "bg-indigo text-white",
  sand: "bg-sand-soft text-sand-ink",
  teal: "bg-teal-soft text-teal-verified",
};

// Static pill, or a toggle button when `onClick` is given.
export default function Chip({ tone = "soft", icon, onClick, className = "", children, ...rest }) {
  const cls = `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${tones[tone]} ${className}`;
  const inner = (<>{icon && <Icon name={icon} className="h-3.5 w-3.5" />}{children}</>);
  if (onClick) return <button type="button" onClick={onClick} className={`${cls} min-h-[36px] transition`} {...rest}>{inner}</button>;
  return <span className={cls} {...rest}>{inner}</span>;
}
