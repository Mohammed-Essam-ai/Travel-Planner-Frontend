const widths = { narrow: "max-w-2xl", medium: "max-w-5xl", default: "max-w-6xl", wide: "max-w-[1390px]" };
const gaps = { md: "space-y-6", lg: "space-y-10" };

// One width/spacing convention for every page body.
export default function PageContainer({ size = "default", gap = "md", className = "", children }) {
  return <div className={`mx-auto w-full ${widths[size]} ${gaps[gap]} ${className}`}>{children}</div>;
}
