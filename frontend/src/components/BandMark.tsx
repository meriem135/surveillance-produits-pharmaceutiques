/**
 * Logo VigiloChain : l'échelle graduée d'un enregistreur de température, dont la plage
 * de conformité (2–8 °C) est marquée par une bande pleine.
 */
export default function BandMark({ size = 28, inverted = false }: { size?: number; inverted?: boolean }) {
  void inverted;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false" className="shrink-0">
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#0A7B8C" />
      <g stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <line x1="9" y1="7.5" x2="15" y2="7.5" />
        <line x1="9" y1="24.5" x2="15" y2="24.5" />
        <line x1="9" y1="11.5" x2="12.5" y2="11.5" />
        <line x1="9" y1="20.5" x2="12.5" y2="20.5" />
      </g>
      <rect x="9" y="13.5" width="14" height="5" rx="1" fill="#fff" />
      <line x1="23" y1="7.5" x2="23" y2="24.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function Wordmark({ sub, onDark = false }: { sub?: string; onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <BandMark />
      <span className="leading-none text-left">
        <span className="block text-[20px] font-semibold tracking-[-0.01em]" style={{ fontFamily: 'var(--display)', color: onDark ? '#fff' : 'var(--text-primary)' }}>VigiloChain</span>
        {sub && <span className="block text-[12px] mt-1" style={{ color: onDark ? 'var(--nav-muted)' : 'var(--text-muted)' }}>{sub}</span>}
      </span>
    </span>
  );
}
