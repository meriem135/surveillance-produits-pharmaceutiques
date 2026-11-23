/**
 * Illustration du projet : la courbe d'un enregistreur de chambre froide. La mesure transmise
 * (trait plein) reste dans la plage 2–8 °C, mais pendant l'attaque elle est figée alors que la
 * température réelle (pointillés) sort de la plage : VigiloChain lève une alerte.
 * Toujours posée sur un fond sombre (en-tête de l'accueil, écran de connexion).
 */
export default function TraceIllustration({ className = '' }: { className?: string }) {
  const y = (t: number) => 260 - t * 20;
  return (
    <svg viewBox="0 0 640 300" role="img" className={className}
      aria-label="Courbe de température : la mesure transmise est figée dans la plage 2 à 8 °C pendant que la température réelle en sort ; VigiloChain lève une alerte">
      {/* papier d'enregistreur */}
      <defs>
        <pattern id="vc-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="rgba(127,216,229,0.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="40" y="20" width="580" height="240" fill="url(#vc-grid)" />
      {/* plage 2–8 °C */}
      <rect x="40" y={y(8)} width="580" height={y(2) - y(8)} fill="rgba(79,195,212,0.12)" />
      <line x1="40" x2="620" y1={y(8)} y2={y(8)} stroke="rgba(79,195,212,0.55)" strokeDasharray="2 4" />
      <line x1="40" x2="620" y1={y(2)} y2={y(2)} stroke="rgba(79,195,212,0.55)" strokeDasharray="2 4" />
      <g fontSize="14" fill="#8FA6B6" fontFamily="var(--body)" textAnchor="end">
        <text x="32" y={y(8) + 4}>8 °C</text>
        <text x="32" y={y(2) + 4}>2 °C</text>
      </g>
      {/* fenêtre d'attaque */}
      <rect x="340" y="20" width="160" height="240" fill="rgba(255,122,136,0.10)" />
      <line x1="340" x2="340" y1="20" y2="260" stroke="rgba(255,122,136,0.5)" />
      <line x1="500" x2="500" y1="20" y2="260" stroke="rgba(255,122,136,0.5)" />
      {/* température réelle */}
      <path d="M330 155.3 L340 156.0 L350 138.8 L360 122.3 L370 107.1 L380 93.8 L390 82.8 L400 74.7 L410 69.7 L420 68.0 L430 69.7 L440 74.7 L450 82.8 L460 93.8 L470 107.1 L480 122.3 L490 138.8 L500 156.0 L510 184.5" fill="none" stroke="#FF7A88" strokeWidth="2" strokeDasharray="5 5" strokeLinejoin="round" />
      {/* mesure transmise */}
      <path d="M40 160.0 L50 148.8 L60 153.5 L70 154.7 L80 141.9 L90 137.7 L100 147.1 L110 146.4 L120 137.0 L130 142.1 L140 154.3 L150 152.1 L160 148.0 L170 159.9 L180 170.2 L190 165.0 L200 165.0 L210 178.3 L220 181.5 L230 172.3 L240 174.3 L250 183.6 L260 177.6 L270 166.1 L280 169.4 L290 172.8 L300 160.2 L310 150.8 L320 156.5 L330 155.3 L340 156.0 L350 156.0 L360 156.0 L370 156.0 L380 156.0 L390 156.0 L400 156.0 L410 156.0 L420 156.0 L430 156.0 L440 156.0 L450 156.0 L460 156.0 L470 156.0 L480 156.0 L490 156.0 L500 156.0 L510 184.5 L520 176.9 L530 167.1 L540 172.3 L550 174.1 L560 160.4 L570 153.1 L580 159.3 L590 155.7 L600 141.8 L610 141.5 L620 149.5" fill="none" stroke="#7FD8E5" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* alerte */}
      <g transform="translate(352 34)">
        <rect width="136" height="28" rx="4" fill="#FF7A88" />
        <text x="68" y="18.5" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#2A0A10" fontFamily="var(--body)">Mesure figée : alerte</text>
      </g>
      <g fontSize="14" fontFamily="var(--body)">
        <line x1="44" x2="64" y1="284" y2="284" stroke="#7FD8E5" strokeWidth="2.5" />
        <text x="70" y="289" fill="#C6D4DE">mesure transmise</text>
        <line x1="204" x2="224" y1="284" y2="284" stroke="#FF7A88" strokeWidth="2" strokeDasharray="5 4" />
        <text x="230" y="289" fill="#C6D4DE">température réelle</text>
      </g>
    </svg>
  );
}
