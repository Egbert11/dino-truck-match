import type { TileKindId } from '../data/tileCatalog';

interface TileIllustrationProps {
  kind: TileKindId;
  className?: string;
}

export function TileIllustration({ kind, className = 'w-full h-full' }: TileIllustrationProps) {
  switch (kind) {
    case 'trex':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Spikes */}
          <path
            d="M32 22 L38 11 L46 21 L54 11 L61 23"
            fill="#f97316"
            stroke="#c2410c"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Tail & Body */}
          <path
            d="M22 68 Q12 64 14 54 Q22 57 30 56 L36 32 Q38 18 56 18 Q76 18 82 32 Q85 43 72 48 L60 50 L62 76 Q62 84 52 84 L38 84 Q28 84 26 74 Z"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Belly */}
          <path d="M40 54 Q52 54 55 76 L37 76 Q34 62 40 54 Z" fill="#bbf7d0" />
          {/* Tiny Arm */}
          <path d="M58 55 L70 57 L68 63" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="63" cy="30" r="6" fill="#ffffff" />
          <circle cx="65" cy="30" r="3" fill="#0f172a" />
          <circle cx="66" cy="28.5" r="1.2" fill="#ffffff" />
          {/* Smile & Teeth */}
          <path d="M58 41 Q70 44 78 39" fill="none" stroke="#14532d" strokeWidth="3" strokeLinecap="round" />
          <path d="M64 41 L66 45 L69 41" fill="#ffffff" />
          <circle cx="54" cy="37" r="3.5" fill="#86efac" opacity="0.8" />
        </svg>
      );

    case 'triceratops':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Frill */}
          <path
            d="M28 52 Q16 26 38 18 Q54 14 60 32 L54 58 Z"
            fill="#0284c7"
            stroke="#075985"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="32" r="3.5" fill="#bae6fd" />
          <circle cx="39" cy="24" r="3.5" fill="#bae6fd" />
          {/* Body */}
          <path
            d="M16 66 Q16 50 38 48 L64 46 Q82 48 82 64 Q82 76 70 78 L66 84 L57 84 L56 76 L40 76 L38 84 L29 84 L28 74 Q16 74 16 66 Z"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Horns */}
          <path d="M54 32 L72 19 L61 38 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M74 47 L88 38 L80 53 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="62" cy="49" r="5.5" fill="#ffffff" />
          <circle cx="63.5" cy="49" r="2.8" fill="#0f172a" />
          <circle cx="64.5" cy="47.5" r="1.1" fill="#ffffff" />
          <path d="M67 60 Q75 63 79 58" fill="none" stroke="#075985" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'stegosaurus':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Back Plates */}
          <path
            d="M28 45 L32 25 L43 39 L50 18 L59 38 L68 24 L72 46 Z"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Tail Spikes */}
          <path d="M12 58 L20 52 L22 61 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          {/* Body */}
          <path
            d="M14 66 Q24 44 50 42 Q74 42 84 56 Q87 66 78 70 L70 70 L68 83 L59 83 L58 72 L40 72 L38 83 L29 83 L28 70 Q16 72 14 66 Z"
            fill="#a855f7"
            stroke="#6b21a8"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Spots */}
          <circle cx="46" cy="56" r="4" fill="#d8b4fe" />
          <circle cx="57" cy="60" r="3" fill="#d8b4fe" />
          {/* Eye */}
          <circle cx="74" cy="54" r="5" fill="#ffffff" />
          <circle cx="75.5" cy="54" r="2.5" fill="#0f172a" />
          <path d="M74 63 Q80 65 83 61" fill="none" stroke="#581c87" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'brachiosaurus':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Body & Long Neck */}
          <path
            d="M16 70 Q18 54 38 54 L52 54 L58 24 Q60 14 72 14 Q83 14 84 24 Q84 32 72 34 L67 62 Q67 74 58 74 L56 85 L47 85 L46 74 L32 74 L30 85 L22 85 L21 73 Q15 74 16 70 Z"
            fill="#14b8a6"
            stroke="#0f766e"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="63" r="4" fill="#99f6e4" />
          <circle cx="50" cy="65" r="3" fill="#99f6e4" />
          {/* Eye */}
          <circle cx="72" cy="22" r="5" fill="#ffffff" />
          <circle cx="73.5" cy="22" r="2.5" fill="#0f172a" />
          <path d="M73 29 Q78 31 82 28" fill="none" stroke="#134e4a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'pterosaur':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Wings */}
          <path
            d="M46 52 L14 26 Q20 50 38 60 Z"
            fill="#f472b6"
            stroke="#be185d"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M54 52 L86 26 Q80 50 62 60 Z"
            fill="#f472b6"
            stroke="#be185d"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Body */}
          <ellipse cx="50" cy="62" rx="14" ry="18" fill="#fb7185" stroke="#be185d" strokeWidth="3.5" />
          {/* Crest & Beak */}
          <path
            d="M44 36 L34 20 L54 32 Q62 34 62 44 L78 49 L58 53 Q44 52 44 36 Z"
            fill="#f43f5e"
            stroke="#9f1239"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="54" cy="42" r="4.8" fill="#ffffff" />
          <circle cx="55.5" cy="42" r="2.4" fill="#0f172a" />
        </svg>
      );

    case 'excavator':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Boom & Arm */}
          <path
            d="M50 56 L66 24 L82 34 L77 52"
            fill="none"
            stroke="#eab308"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M50 56 L66 24 L82 34 L77 52"
            fill="none"
            stroke="#a16207"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bucket */}
          <path
            d="M72 51 L88 53 Q90 66 76 67 L68 60 Z"
            fill="#64748b"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cab */}
          <rect x="20" y="34" width="34" height="32" rx="8" fill="#facc15" stroke="#a16207" strokeWidth="3.5" />
          <rect x="27" y="40" width="20" height="14" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
          {/* Tracks */}
          <rect x="14" y="66" width="48" height="18" rx="9" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="24" cy="75" r="4.5" fill="#cbd5e1" />
          <circle cx="38" cy="75" r="4.5" fill="#cbd5e1" />
          <circle cx="52" cy="75" r="4.5" fill="#cbd5e1" />
        </svg>
      );

    case 'bulldozer':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Exhaust */}
          <rect x="52" y="22" width="6" height="16" rx="2" fill="#475569" stroke="#0f172a" strokeWidth="2" />
          {/* Cab & Hood */}
          <rect x="22" y="30" width="28" height="34" rx="7" fill="#fb923c" stroke="#c2410c" strokeWidth="3.5" />
          <rect x="27" y="35" width="18" height="14" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <rect x="46" y="42" width="24" height="22" rx="5" fill="#f97316" stroke="#c2410c" strokeWidth="3.5" />
          {/* Front Blade */}
          <path
            d="M72 44 Q86 46 86 64 L86 78 L72 78 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Tracks */}
          <rect x="16" y="64" width="52" height="19" rx="9.5" fill="#334155" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="27" cy="73.5" r="4.5" fill="#cbd5e1" />
          <circle cx="42" cy="73.5" r="4.5" fill="#cbd5e1" />
          <circle cx="57" cy="73.5" r="4.5" fill="#cbd5e1" />
        </svg>
      );

    case 'firetruck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Siren */}
          <rect x="64" y="25" width="12" height="8" rx="4" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
          {/* Ladder */}
          <rect x="14" y="30" width="44" height="8" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          <line x1="22" y1="30" x2="22" y2="38" stroke="#475569" strokeWidth="2" />
          <line x1="34" y1="30" x2="34" y2="38" stroke="#475569" strokeWidth="2" />
          <line x1="46" y1="30" x2="46" y2="38" stroke="#475569" strokeWidth="2" />
          {/* Truck Body */}
          <path
            d="M14 40 L58 40 L58 34 L76 34 Q86 34 86 48 L86 72 L14 72 Z"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Stripe & Window */}
          <rect x="16" y="56" width="68" height="6" fill="#fef08a" />
          <rect x="62" y="40" width="17" height="13" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          {/* Wheels */}
          <circle cx="30" cy="75" r="10" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="30" cy="75" r="4" fill="#cbd5e1" />
          <circle cx="70" cy="75" r="10" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="70" cy="75" r="4" fill="#cbd5e1" />
        </svg>
      );

    case 'dumptruck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Tipping Bed */}
          <path
            d="M12 38 L52 28 L58 58 L18 62 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <line x1="28" y1="35" x2="32" y2="59" stroke="#ca8a04" strokeWidth="3" />
          <line x1="42" y1="32" x2="46" y2="58" stroke="#ca8a04" strokeWidth="3" />
          {/* Cab */}
          <path
            d="M58 40 L76 40 Q86 40 86 52 L86 70 L58 70 Z"
            fill="#3b82f6"
            stroke="#1d4ed8"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="64" y="45" width="15" height="12" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          {/* Chassis */}
          <rect x="16" y="64" width="70" height="8" rx="3" fill="#475569" />
          {/* Wheels */}
          <circle cx="29" cy="75" r="10" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="29" cy="75" r="4" fill="#cbd5e1" />
          <circle cx="72" cy="75" r="10" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="72" cy="75" r="4" fill="#cbd5e1" />
        </svg>
      );

    case 'crane':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {/* Crane Boom */}
          <path
            d="M36 52 L74 18 L82 24 L46 56 Z"
            fill="#84cc16"
            stroke="#4d7c0f"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cable & Hook */}
          <line x1="78" y1="22" x2="78" y2="46" stroke="#334155" strokeWidth="3" />
          <path d="M78 46 Q83 52 76 55 Q72 56 72 51" fill="none" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
          {/* Truck Base */}
          <rect x="14" y="54" width="48" height="18" rx="5" fill="#a3e635" stroke="#4d7c0f" strokeWidth="3.5" />
          <rect x="20" y="38" width="22" height="18" rx="5" fill="#65a30d" stroke="#3f6212" strokeWidth="3" />
          <rect x="24" y="42" width="13" height="9" rx="2.5" fill="#e0f2fe" />
          {/* Wheels */}
          <circle cx="26" cy="76" r="9.5" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="26" cy="76" r="3.8" fill="#cbd5e1" />
          <circle cx="52" cy="76" r="9.5" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="52" cy="76" r="3.8" fill="#cbd5e1" />
        </svg>
      );
  }
}
