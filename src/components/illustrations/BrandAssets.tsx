import React from 'react';

// Ícono del Politécnico Ciudad del Conocimiento en el menú lateral
export const CityOfKnowledgeLogo: React.FC<{ className?: string }> = ({
  className = 'w-14 h-12',
}) => (
  <svg
    viewBox="0 0 80 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Píxeles de colores emergiendo del libro */}
    <rect x="28" y="8" width="6" height="6" rx="1.5" fill="#F59E0B" />
    <rect x="37" y="4" width="7" height="7" rx="1.5" fill="#38BDF8" />
    <rect x="46" y="10" width="6" height="6" rx="1.5" fill="#A855F7" />
    <rect x="34" y="15" width="5" height="5" rx="1.2" fill="#FACC15" />
    <rect x="43" y="18" width="5" height="5" rx="1.2" fill="#22C55E" />
    <rect x="23" y="16" width="4.5" height="4.5" rx="1" fill="#60A5FA" />
    {/* Libro abierto */}
    <path
      d="M14 27C14 25.3431 15.3431 24 17 24H33C36.866 24 40 27.134 40 31V52C40 49.7909 38.2091 48 36 48H17C15.3431 48 14 46.6569 14 45V27Z"
      fill="#EFF6FF"
      stroke="#60A5FA"
      strokeWidth="2"
    />
    <path
      d="M66 27C66 25.3431 64.6569 24 63 24H47C43.134 24 40 27.134 40 31V52C40 49.7909 41.7909 48 44 48H63C64.6569 48 66 46.6569 66 45V27Z"
      fill="#DBEAFE"
      stroke="#3B82F6"
      strokeWidth="2"
    />
    {/* Base decorativa */}
    <path
      d="M10 47C10 47 23 55 40 55C57 55 70 47 70 47"
      stroke="#93C5FD"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// Ícono del logotipo DIGILETRAS en el encabezado
export const DigiletrasBookIcon: React.FC<{ className?: string }> = ({
  className = 'w-11 h-10',
}) => (
  <svg
    viewBox="0 0 64 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="27" y="4" width="5" height="5" rx="1.2" fill="#7A3EE8" />
    <rect x="35" y="7" width="4.5" height="4.5" rx="1.2" fill="#F58A1F" />
    <rect x="21" y="9" width="4" height="4" rx="1" fill="#38BDF8" />
    <path
      d="M8 18C8 16.3431 9.34315 15 11 15H25C28.866 15 32 18.134 32 22V44C32 41.7909 30.2091 40 28 40H11C9.34315 40 8 38.6569 8 37V18Z"
      fill="#60A5FA"
      stroke="#1E4FA3"
      strokeWidth="2.4"
    />
    <path
      d="M56 18C56 16.3431 54.6569 15 53 15H39C35.134 15 32 18.134 32 22V44C32 41.7909 33.7909 40 36 40H53C54.6569 40 56 38.6569 56 37V18Z"
      fill="#DBEAFE"
      stroke="#1E4FA3"
      strokeWidth="2.4"
    />
    <path d="M14 23H25M14 29H24M39 23H50M39 29H49" stroke="#1E4FA3" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Trofeo dorado para la tarjeta motivacional del menú lateral
export const TrophyIllustration: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20',
}) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Destellos */}
    <circle cx="18" cy="24" r="2.5" fill="#FDE047" />
    <circle cx="78" cy="22" r="2.5" fill="#FDE047" />
    <path d="M48 8L50 13L55 15L50 17L48 22L46 17L41 15L46 13L48 8Z" fill="#FDE047" />
    {/* Asas del trofeo */}
    <path
      d="M28 28H20C17.8 28 16 29.8 16 32V37C16 42.5 20.5 47 26 47H30"
      stroke="#FBBF24"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M68 28H76C78.2 28 80 29.8 80 32V37C80 42.5 75.5 47 70 47H66"
      stroke="#F59E0B"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Copa */}
    <path
      d="M27 24H69V39C69 50.6 59.6 60 48 60C36.4 60 27 50.6 27 39V24Z"
      fill="url(#trophyGrad)"
      stroke="#FDE68A"
      strokeWidth="2"
    />
    {/* Brillo vertical */}
    <path d="M34 30V39C34 45 38 50 42 52" stroke="#FEF9C3" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    {/* Tallo y base */}
    <rect x="43" y="60" width="10" height="12" rx="2" fill="#D97706" />
    <rect x="33" y="72" width="30" height="7" rx="3" fill="#F59E0B" />
    <rect x="28" y="79" width="40" height="7" rx="3.5" fill="#B45309" />
    <defs>
      <linearGradient id="trophyGrad" x1="27" y1="24" x2="69" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.55" stopColor="#FBBF24" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
  </svg>
);

// Libros apilados para el banner "Consejo del día"
export const StackedBooksIllustration: React.FC<{ className?: string }> = ({
  className = 'w-28 h-20',
}) => (
  <svg
    viewBox="0 0 128 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="66" cy="78" rx="48" ry="7" fill="#BFDBFE" opacity="0.65" />
    {/* Libro inferior naranja */}
    <path d="M26 58L94 48L108 58L40 68L26 58Z" fill="#FB923C" />
    <path d="M26 58V70L40 80V68L26 58Z" fill="#EA580C" />
    <path d="M40 68L108 58V68L40 80V68Z" fill="#FEF3C7" stroke="#EA580C" strokeWidth="1.5" />
    {/* Libro medio azul */}
    <path d="M30 40L96 31L108 40L42 49L30 40Z" fill="#3B82F6" />
    <path d="M30 40V51L42 60V49L30 40Z" fill="#1D4ED8" />
    <path d="M42 49L108 40V50L42 60V49Z" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
    {/* Libro superior amarillo */}
    <path d="M34 22L92 14L104 23L46 31L34 22Z" fill="#FACC15" />
    <path d="M34 22V32L46 41V31L34 22Z" fill="#CA8A04" />
    <path d="M46 31L104 23V32L46 41V31Z" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="1.5" />
  </svg>
);

// Avatar ilustrado del estudiante Juan
export const StudentAvatarSvg: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="32" fill="#CFE4FF" />
    {/* Hombros / camisa escolar */}
    <path d="M12 62C14 48 22 44 32 44C42 44 50 48 52 62H12Z" fill="#FFFFFF" />
    <path d="M25 44L32 52L39 44" fill="#1E4FA3" />
    {/* Cuello */}
    <rect x="27" y="38" width="10" height="8" rx="4" fill="#B5754A" />
    {/* Cabeza */}
    <circle cx="32" cy="28" r="13" fill="#C6865A" />
    {/* Cabello rizado */}
    <path
      d="M18 27C17 18 23 11 32 11C41 11 47 17 46 26C44 21 39 18 32 19C26 19 21 22 18 27Z"
      fill="#2A1B12"
    />
    <circle cx="24" cy="16" r="5" fill="#2A1B12" />
    <circle cx="32" cy="14" r="5.5" fill="#2A1B12" />
    <circle cx="40" cy="17" r="4.5" fill="#2A1B12" />
    {/* Ojos y sonrisa */}
    <circle cx="27" cy="28" r="1.7" fill="#1F1610" />
    <circle cx="37" cy="28" r="1.7" fill="#1F1610" />
    <path
      d="M27.5 34C29 36.2 35 36.2 36.5 34"
      stroke="#5C2D16"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
