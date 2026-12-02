// Gold four-point star used for section headings in the Plan a Trip design.
export default function Sparkle({ size = 28, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 1c1.2 8 5 12.8 15 15-10 2.2-13.8 7-15 15-1.2-8-5-12.8-15-15C11 13.8 14.800 9 16 1Z" fill="#f9b934" />
    </svg>
  );
}
