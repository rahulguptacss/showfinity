export default function Logo({ light = false }: { light?: boolean }) {
  const word = light ? "#F8F5F0" : "#800020";
  const line = light ? "#C5A059" : "#151515";
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden>
        <path d="M20 2 36 20 20 38 4 20Z" fill="none" stroke="#C5A059" strokeWidth="1.4" />
        <path d="M20 8 30 20 20 32 10 20Z" fill={light ? "#800020" : "#800020"} />
        <text x="20" y="23.5" textAnchor="middle" fontSize="9" fontFamily="Georgia, serif" fill="#F8F5F0">
          SF
        </text>
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[22px] leading-none tracking-wide" style={{ color: word }}>
          Showfinity
        </span>
        <span className="mt-1 block text-[9px] font-semibold tracking-[0.28em] uppercase" style={{ color: line }}>
          Event Management
        </span>
      </span>
    </span>
  );
}
