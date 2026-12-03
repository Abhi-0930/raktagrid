export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="rg-drop" x1="8" y1="3" x2="24" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0606C" />
          <stop offset="1" stopColor="#D62F3D" />
        </linearGradient>
      </defs>
      <path d="M16 2.5s-9.5 10.6-9.5 17.1a9.5 9.5 0 0 0 19 0C25.5 13.1 16 2.5 16 2.5Z" fill="url(#rg-drop)" />
      {/* the grid: a lattice of donor nodes, one lit at the centre */}
      <g fill="#fff" fillOpacity="0.55">
        <circle cx="12" cy="16.5" r="1.2" />
        <circle cx="16" cy="16.5" r="1.2" />
        <circle cx="20" cy="16.5" r="1.2" />
        <circle cx="12" cy="20.5" r="1.2" />
        <circle cx="20" cy="20.5" r="1.2" />
        <circle cx="12" cy="24.5" r="1.2" />
        <circle cx="16" cy="24.5" r="1.2" />
        <circle cx="20" cy="24.5" r="1.2" />
      </g>
      <circle cx="16" cy="20.5" r="2" fill="#fff" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="font-display text-[1.25rem] font-bold tracking-[-0.04em] text-ink">
        Rakta<span className="text-blood">Grid</span>
      </span>
    </span>
  );
}
