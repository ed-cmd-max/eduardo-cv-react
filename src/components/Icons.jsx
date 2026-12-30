const paths = {
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  external: <><path d="M7 17 17 7M8 7h9v9" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="3" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18" /></>,
  github: <><path d="M9 20c-4 1-4-2-6-2m12 4v-4a4 4 0 0 0-1-3c4-.5 7-2 7-7a6 6 0 0 0-2-4 6 6 0 0 0 0-4s-2 0-5 2a17 17 0 0 0-6 0C5 0 3 0 3 0a6 6 0 0 0 0 4 6 6 0 0 0-2 4c0 5 3 6.5 7 7a4 4 0 0 0-1 3v4" transform="translate(2 2) scale(.83)" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7m0-10v.1m4 10v-7m0 3c0-4 5-4 5 0v4" /></>,
  graduation: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7" /></>,
};

export function Icon({ name, size = 20, className = "" }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function BrandIcon({ name }) {
  const marks = {
    React: <g fill="none" stroke="#61dafb" strokeWidth="1.6"><ellipse cx="24" cy="24" rx="21" ry="8" /><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" /><circle cx="24" cy="24" r="3.5" fill="#61dafb" stroke="none" /></g>,
    Kotlin: <><path d="M5 4h38L23 24 43 44H5Z" fill="#a875ff" /><path d="M5 4h38L5 42Z" fill="#fa805a" /><path d="m5 4 19 19L5 43Z" fill="#6957ef" /></>,
    "Node.js": <><path d="m24 3 18 10.5v21L24 45 6 34.5v-21Z" fill="none" stroke="#75c86a" strokeWidth="3" /><text x="24" y="29" textAnchor="middle" fontSize="15" fontWeight="700" fill="#75c86a">JS</text></>,
    Docker: <><path d="M4 25h33c1-4 4-7 8-7-1 4-2 7-6 9-3 11-12 16-24 15C8 41 4 35 4 25Z" fill="#2496ed" /><g fill="#70c8ff">{[[8,18],[15,18],[22,18],[29,18],[15,11],[22,11],[22,4]].map(([x,y]) => <rect key={x+":"+y} x={x} y={y} width="6" height="6" rx="1" />)}</g></>,
    AWS: <><text x="24" y="26" fontSize="19" fontWeight="700" textAnchor="middle" fill="#eaf1f0">aws</text><path d="M6 31c11 8 24 9 36 1m-8 0 8-1-2 7" fill="none" stroke="#ffad38" strokeWidth="2.6" strokeLinecap="round" /></>,
    PostgreSQL: <><path d="M12 31c-5-2-8-8-8-16C4 7 10 3 18 4c3-2 8-2 12 0 9-1 14 5 14 13 0 7-4 13-10 15l-2 9c-1 4-8 5-10 0l-1-10c-4 3-7 3-9 0Z" fill="#376c99" stroke="#8ec5ed" strokeWidth="2" /><path d="M15 10c-4 3-5 8-3 14m19-14c5 2 8 6 7 12M22 12c-4 5-4 12-1 19m2-12 2 17c0 4 4 5 6 1" fill="none" stroke="#d1e9fa" strokeWidth="2" strokeLinecap="round" /></>,
  };
  return <svg className="brand-icon" viewBox="0 0 48 48" aria-hidden="true">{marks[name]}</svg>;
}
