const widths = { narrow: "max-w-2xl", medium: "max-w-5xl", default: "max-w-6xl", wide: "max-w-[1240px]" };
const gaps = { md: "space-y-6", lg: "space-y-8" };

// Standard page body: one padding / max-width / vertical-rhythm convention for every page.
export default function PageShell({ size = "default", gap = "md", className = "", children }) {
  return <div className={`mx-auto w-full px-4 py-6 sm:px-8 lg:px-10 lg:py-9 ${widths[size]} ${gaps[gap]} ${className}`}>{children}</div>;
}
