interface LogoProps {
  size?: number;
}

export default function Logo({ size = 80 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rainbowCircle" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="16%" stopColor="#F97316" />
          <stop offset="33%" stopColor="#EAB308" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="66%" stopColor="#3B82F6" />
          <stop offset="83%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {/* Círculo exterior multicolor */}
      <circle cx="50" cy="50" r="48" fill="url(#rainbowCircle)" />

      {/* Fondo blanco interior */}
      <circle cx="50" cy="50" r="44" fill="white" />

      {/* Adulto - parte superior central */}
      <circle cx="50" cy="28" r="9" fill="#3B82F6" />
      <path
        d="M 38 37 Q 36 52 42 62 L 58 62 Q 64 52 62 37 Z"
        fill="#3B82F6"
      />

      {/* Niña - izquierda inferior */}
      <circle cx="30" cy="70" r="7" fill="#EC4899" />
      <path
        d="M 22 77 Q 20 87 24 92 L 36 92 Q 40 87 38 77 Z"
        fill="#EC4899"
      />

      {/* Varón 1 - centro inferior */}
      <circle cx="50" cy="72" r="7" fill="#10B981" />
      <path
        d="M 42 79 Q 40 89 44 94 L 56 94 Q 60 89 58 79 Z"
        fill="#10B981"
      />

      {/* Varón 2 - derecha inferior */}
      <circle cx="70" cy="70" r="7" fill="#F59E0B" />
      <path
        d="M 62 77 Q 60 87 64 92 L 76 92 Q 80 87 78 77 Z"
        fill="#F59E0B"
      />
    </svg>
  );
}
