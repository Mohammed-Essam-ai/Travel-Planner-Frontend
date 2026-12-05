const tones = { ink: "text-brand-ink", deep: "text-[#114e84]" };

// Page title block: h1 + optional subtitle on the left, optional actions on the right.
export default function PageHeader({ title, subtitle, icon: Icon, actions, tone = "ink" }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className={`flex items-center gap-3 text-3xl font-bold sm:text-4xl ${tones[tone]}`}>{Icon && <Icon className="h-8 w-8 shrink-0 fill-amber-300 text-amber-300" />}{title}</h1>
        {subtitle && <p className={`mt-1 text-slate-600 ${tone === "deep" ? "text-[#114e84] sm:text-lg" : ""}`}>{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2 self-start">{actions}</div>}
    </header>
  );
}
