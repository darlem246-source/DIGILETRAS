import React from 'react';

// Ilustración original del banner de bienvenida: estudiante del Politécnico Ciudad del Conocimiento
export const WelcomeStudentSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 420 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Ilustración de un estudiante sonriente con uniforme escolar sosteniendo un libro abierto frente al Politécnico Ciudad del Conocimiento"
  >
    <defs>
      <linearGradient id="skyGlow" x1="0" y1="0" x2="420" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#CFE6FF" stopOpacity="0" />
        <stop offset="1" stopColor="#B8DAFF" stopOpacity="0.45" />
      </linearGradient>
    </defs>

    {/* Fondo suave del edificio escolar */}
    <g opacity="0.55">
      <rect x="268" y="88" width="136" height="114" rx="8" fill="#B5D3F8" />
      <rect x="296" y="64" width="80" height="138" rx="6" fill="#A5C8F5" />
      <polygon points="290,66 336,44 382,66" fill="#8FB9F0" />
      {/* Ventanas del politécnico */}
      {[104, 128, 152].map((y) => (
        <React.Fragment key={y}>
          <rect x="278" y={y} width="12" height="16" rx="2" fill="#E6F1FF" />
          <rect x="310" y={y - 14} width="14" height="16" rx="2" fill="#E6F1FF" />
          <rect x="330" y={y - 14} width="14" height="16" rx="2" fill="#E6F1FF" />
          <rect x="350" y={y - 14} width="14" height="16" rx="2" fill="#E6F1FF" />
          <rect x="382" y={y} width="12" height="16" rx="2" fill="#E6F1FF" />
        </React.Fragment>
      ))}
      <rect x="326" y="166" width="22" height="36" rx="4" fill="#7DA8E3" />
    </g>

    {/* Destellos y estrellitas */}
    <path d="M54 52L57 59L64 62L57 65L54 72L51 65L44 62L51 59L54 52Z" fill="#A855F7" />
    <path d="M242 36L244 41L249 43L244 45L242 50L240 45L235 43L240 41L242 36Z" fill="#60A5FA" />
    <circle cx="110" cy="40" r="4" fill="#FACC15" />
    <circle cx="294" cy="42" r="3.5" fill="#A855F7" opacity="0.7" />

    {/* Libro flotante izquierdo */}
    <g transform="translate(56, 78) rotate(-10)">
      <rect x="0" y="6" width="54" height="40" rx="6" fill="#FFFFFF" stroke="#2B6CE6" strokeWidth="2.5" />
      <line x1="27" y1="6" x2="27" y2="46" stroke="#2B6CE6" strokeWidth="2.5" />
      <path d="M7 16H21M7 24H20M7 32H18" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M33 16H47M33 24H46M33 32H44" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Libro pequeño flotante derecho */}
    <g transform="translate(264, 52) rotate(12)">
      <rect x="0" y="0" width="38" height="28" rx="4" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
      <line x1="19" y1="0" x2="19" y2="28" stroke="#3B82F6" strokeWidth="2" />
    </g>

    {/* Lápiz amarillo flotante */}
    <g transform="translate(322, 66) rotate(36)">
      <rect x="0" y="0" width="14" height="44" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
      <rect x="0" y="0" width="14" height="9" rx="2" fill="#F472B6" />
      <polygon points="0,44 14,44 7,56" fill="#FDE68A" />
      <polygon points="5,52 9,52 7,56" fill="#1E293B" />
    </g>

    {/* Estudiante dominicano sonriente */}
    <g>
      {/* Mochila detrás */}
      <rect x="148" y="122" width="96" height="86" rx="24" fill="#1E3A8A" />
      {/* Torso / polo escolar blanco */}
      <path
        d="M144 218C144 166 164 142 196 142C228 142 248 166 248 218H144Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      {/* Correas de mochila */}
      <path d="M166 146C162 170 160 194 162 218" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
      <path d="M226 146C230 170 232 194 230 218" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
      {/* Cuello de camisa y escudo de libro */}
      <path d="M180 142L196 156L212 142" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="205" y="168" width="16" height="13" rx="3" fill="#DBEAFE" stroke="#1E4FA3" strokeWidth="1.5" />
      {/* Cuello y cabeza */}
      <rect x="184" y="120" width="24" height="24" rx="10" fill="#B5754A" />
      <ellipse cx="196" cy="96" rx="31" ry="34" fill="#C6865A" />
      {/* Orejas */}
      <circle cx="165" cy="98" r="6" fill="#B5754A" />
      <circle cx="227" cy="98" r="6" fill="#B5754A" />
      {/* Cabello rizado */}
      <path
        d="M162 90C160 66 177 50 198 50C219 50 234 65 231 89C226 76 213 71 196 72C181 73 169 78 162 90Z"
        fill="#2A1B12"
      />
      <circle cx="177" cy="60" r="10" fill="#2A1B12" />
      <circle cx="196" cy="54" r="12" fill="#2A1B12" />
      <circle cx="215" cy="61" r="10" fill="#2A1B12" />
      <circle cx="225" cy="74" r="8" fill="#2A1B12" />
      <circle cx="167" cy="74" r="8" fill="#2A1B12" />
      {/* Cejas y ojos */}
      <path d="M177 85C181 82 186 82 189 84" stroke="#2A1B12" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M203 84C206 82 211 82 215 85" stroke="#2A1B12" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="183" cy="94" r="3.6" fill="#1F1610" />
      <circle cx="209" cy="94" r="3.6" fill="#1F1610" />
      <circle cx="184" cy="92.8" r="1.2" fill="#FFFFFF" />
      <circle cx="210" cy="92.8" r="1.2" fill="#FFFFFF" />
      {/* Nariz y sonrisa alegre */}
      <path d="M196 96C195 101 197 104 200 104" stroke="#9C5E36" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M185 110C190 118 203 118 208 110H185Z" fill="#FFFFFF" stroke="#7C3F23" strokeWidth="1.8" />

      {/* Brazo derecho levantado con pulgar arriba */}
      <path d="M240 162L264 134" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
      <path d="M262 136L270 124" stroke="#C6865A" strokeWidth="14" strokeLinecap="round" />
      {/* Pulgar arriba */}
      <rect x="262" y="102" width="11" height="22" rx="5.5" fill="#C6865A" />
      <rect x="260" y="114" width="20" height="18" rx="7" fill="#B5754A" />

      {/* Libro abierto sostenido en la mano izquierda */}
      <g transform="translate(106, 158) rotate(-8)">
        <path d="M6 10L42 18V54L6 44V10Z" fill="#1E4FA3" />
        <path d="M78 10L42 18V54L78 44V10Z" fill="#2563EB" />
        <path d="M10 12L42 19V50L10 42V12Z" fill="#FFFFFF" />
        <path d="M74 12L42 19V50L74 42V12Z" fill="#EFF6FF" />
      </g>
      {/* Mano sosteniendo el libro */}
      <circle cx="122" cy="196" r="8" fill="#C6865A" />
      <circle cx="174" cy="194" r="8" fill="#C6865A" />
    </g>
  </svg>
);
