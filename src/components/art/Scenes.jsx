// Flat vector illustrations (the reference uses illustrated art rather than photos).
// Used as the image fallback for places/trips and for hero artwork. Each fills its parent.
const Svg = ({ children, viewBox = "0 0 400 300", ...p }) => (
  <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-hidden="true" {...p}>{children}</svg>
);
const Palm = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M0 0c4-30 6-60 2-95" stroke="#6b4423" strokeWidth="7" fill="none" strokeLinecap="round" />
    <g fill="#1f8f55"><path d="M2-95c-26-20-52-14-62 0 22-10 42-8 62 0z" /><path d="M2-95c24-24 52-18 62-2-22-8-42-6-62 2z" /><path d="M2-95c-6-22 4-40 20-48-2 18-8 34-20 48z" /><path d="M2-95c-24 6-40 24-40 38 14-12 28-24 40-38z" /><path d="M2-95c22 6 38 22 38 36-14-10-26-22-38-36z" /></g>
  </g>
);

const defs = (id, top, bottom) => (<defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>);

export function DesertScene() {
  return (<Svg>{defs("gd", "#7a9fe0", "#f7dca8")}<rect width="400" height="300" fill="url(#gd)" /><circle cx="320" cy="70" r="26" fill="#fbe7be" />
    <polygon points="40,215 100,140 160,215" fill="#cf8a45" /><polygon points="100,140 160,215 100,215" fill="#b8702f" />
    <polygon points="140,215 235,100 330,215" fill="#e3a54e" /><polygon points="235,100 235,215 140,215" fill="#b8702f" />
    <path d="M0 215c80-16 150-6 220 4s130 6 180-4v85H0z" fill="#e8b96b" /><path d="M0 250c100-22 200-6 400-14v64H0z" fill="#d9a455" /></Svg>);
}
export function BeachScene() {
  return (<Svg>{defs("gb", "#74c7ee", "#bfe8f7")}<rect width="400" height="300" fill="url(#gb)" /><circle cx="40" cy="62" r="24" fill="#fbe7be" />
    <rect y="120" width="400" height="60" fill="#22a6d4" /><path d="M0 150c60-12 120 8 200-2s140-6 200 2v40H0z" fill="#4fc0e6" />
    <path d="M0 175c80-20 160-6 240-10s120 8 160 0v135H0z" fill="#f0d9a2" /><Palm x="350" y="250" s="1.15" /></Svg>);
}
export function SunsetScene() {
  return (<Svg>{defs("gs", "#e8946a", "#f7cb90")}<rect width="400" height="300" fill="url(#gs)" /><circle cx="205" cy="105" r="34" fill="#fbe7be" />
    <path d="M0 170c70-22 140-8 210-14s140-10 190 6v138H0z" fill="#9a5a4a" /><rect y="185" width="400" height="115" fill="#d4806a" />
    <rect x="95" y="228" width="210" height="4" rx="2" fill="#f0a995" /><rect x="125" y="252" width="150" height="4" rx="2" fill="#f0a995" />
    <rect x="198" y="120" width="5" height="100" fill="#4a2b24" /><polygon points="205,124 205,214 246,214" fill="#fdf0d8" /><polygon points="160,222 250,222 236,236 176,236" fill="#3b2420" /></Svg>);
}
export function OasisScene() {
  return (<Svg>{defs("go", "#a9d6f0", "#dff1fa")}<rect width="400" height="300" fill="url(#go)" /><circle cx="40" cy="60" r="24" fill="#fbe7be" />
    <path d="M0 170c90-26 190-10 270-14s100 0 130 6v138H0z" fill="#e8c985" /><ellipse cx="205" cy="238" rx="205" ry="38" fill="#3fb3cc" /><ellipse cx="205" cy="232" rx="95" ry="12" fill="#8fdcea" />
    <Palm x="38" y="212" s=".95" /><Palm x="362" y="212" s=".95" flip /></Svg>);
}
export function CairoScene() {
  return (<Svg>{defs("gc", "#8fa8e0", "#f2d9a6")}<rect width="400" height="300" fill="url(#gc)" /><circle cx="345" cy="95" r="22" fill="#fbe7be" />
    <path d="M30 230a62 62 0 0 1 124 0z" fill="#a97a48" /><rect x="0" y="225" width="195" height="55" fill="#c9a06a" /><rect x="262" y="208" width="138" height="72" fill="#c9a06a" />
    <rect x="212" y="90" width="22" height="190" fill="#c18a52" /><polygon points="206,92 223,50 240,92" fill="#a56a36" /><rect y="270" width="400" height="30" fill="#9a7040" /></Svg>);
}
export function AlexScene() {
  return (<Svg>{defs("ga", "#8ec1e6", "#f3e3be")}<rect width="400" height="300" fill="url(#ga)" /><circle cx="70" cy="70" r="24" fill="#fbe7be" />
    <rect y="170" width="400" height="60" fill="#2f95c8" /><path d="M0 195c70-14 140 6 210-4s130-6 190 2v20H0z" fill="#58b4de" />
    <rect x="184" y="90" width="34" height="115" fill="#f2e6c6" /><polygon points="180,92 201,64 222,92" fill="#c9a06a" /><rect x="190" y="75" width="22" height="14" fill="#e7d6a8" />
    <path d="M0 222c100-18 220-4 400-12v90H0z" fill="#ecd29a" /><rect x="40" y="212" width="90" height="26" fill="#d7bd85" /></Svg>);
}
export function PlanHeroScene() {
  return (<svg viewBox="0 0 600 760" preserveAspectRatio="xMidYMax slice" className="h-full w-full" role="img" aria-hidden="true">
    <defs><linearGradient id="gph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8c7f4" /><stop offset="1" stopColor="#c3d9f7" /></linearGradient></defs>
    <rect width="600" height="760" fill="url(#gph)" />
    <polygon points="0,500 260,230 600,540 600,600 0,600" fill="#8fa6d6" /><polygon points="360,420 600,320 600,600 360,600" fill="#8497cc" opacity=".55" />
    <rect y="520" width="600" height="240" fill="#3d7bd1" /><path d="M0 610c150-24 300 10 600-8v158H0z" fill="#5b9be6" /><path d="M0 690c200-24 360 6 600-10v80H0z" fill="#3d7bd1" />
    <ellipse cx="300" cy="545" rx="270" ry="38" fill="#6c8f5b" />
    <rect x="150" y="430" width="300" height="112" fill="#d8c3a0" /><path d="M222 430a78 78 0 0 1 156 0z" fill="#b88f5e" />
    <rect x="130" y="360" width="46" height="182" fill="#c9b08a" /><polygon points="122,362 153,296 184,362" fill="#a5714a" />
    <rect x="424" y="360" width="46" height="182" fill="#c9b08a" /><polygon points="416,362 447,296 478,362" fill="#a5714a" />
    <g transform="translate(70 560)"><path d="M0 0c6-60 6-120-6-190" stroke="#5a3d22" strokeWidth="12" fill="none" strokeLinecap="round" /><g fill="#2e7d4f"><path d="M-6-190c-50-34-96-22-116 6 46-20 84-18 116-6z" /><path d="M-6-190c40-38 86-26 106-2-44-12-76-8-106 2z" /><path d="M-6-190c-14-34 0-60 28-72-2 30-12 52-28 72z" /></g></g>
    <g transform="translate(530 560) scale(-1 1)"><path d="M0 0c6-60 6-120-6-190" stroke="#5a3d22" strokeWidth="12" fill="none" strokeLinecap="round" /><g fill="#2e7d4f"><path d="M-6-190c-50-34-96-22-116 6 46-20 84-18 116-6z" /><path d="M-6-190c40-38 86-26 106-2-44-12-76-8-106 2z" /><path d="M-6-190c-14-34 0-60 28-72-2 30-12 52-28 72z" /></g></g>
  </svg>);
}
export function TipScene() {
  return (<Svg viewBox="0 0 400 220">{defs("gt", "#a2d3f2", "#e6f4fc")}<rect width="400" height="220" fill="url(#gt)" /><rect y="120" width="400" height="46" fill="#4fb6da" /><rect y="166" width="400" height="54" fill="#f0d9a2" />
    <g transform="translate(372 140)"><path d="M0 0c-8-20-8-34-4-48" stroke="#6b4423" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M-4-48c-16-10-32-8-40 2 14-4 28-4 40-2z" fill="#1f8f55" /><path d="M-4-48c14-12 30-8 36 4-12-6-24-6-36-4z" fill="#1f8f55" /></g></Svg>);
}

export const SCENES = { desert: DesertScene, beach: BeachScene, sunset: SunsetScene, oasis: OasisScene, cairo: CairoScene, alex: AlexScene };
