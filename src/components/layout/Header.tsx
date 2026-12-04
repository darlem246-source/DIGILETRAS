import React, { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, Menu, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StudentAvatarSvg } from '../illustrations/BrandAssets';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onOpenTeacher: () => void;
  onOpenProfile: () => void;
}

// Encabezado con marca DIGILETRAS, notificaciones y perfil del estudiante
export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  onOpenTeacher,
  onOpenProfile,
}) => {
  const {
    student,
    notifications,
    markNotificationsRead,
    accessibility,
    speak,
    stopSpeech,
    isSpeaking,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleReadSummary = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (student.overallScore === null || student.skills === null) {
      speak(
        `Bienvenido a DIGILETRAS, una aplicación de DIGISCHOOL. Hola ${student.name}, estás en ${student.grade}. Aún no has realizado tu diagnóstico inicial. Toca Realizar Quiz para descubrir tu nivel de ruta.`
      );
      return;
    }
    const text = `Bienvenido a DIGILETRAS, una aplicación de DIGISCHOOL. Hola ${student.name}, estás en ${student.grade}. Tu puntaje general es ${student.overallScore} por ciento y estás en el nivel de ruta ${student.routeLevelNumber} de 5. Lectura ${student.skills.lectura} por ciento, Comprensión ${student.skills.comprension} por ciento, Escritura ${student.skills.escritura} por ciento y Ortografía ${student.skills.ortografia} por ciento. Siguiente meta: ${student.nextGoal}.`;
    speak(text);
  };

  return (
    <header className="hc-surface sticky top-0 z-30 border-b border-blue-100/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Izquierda: botón móvil + marca DIGILETRAS */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menú lateral"
            className="rounded-xl border border-blue-100 bg-blue-50/70 p-2 text-[#12316B] hover:bg-blue-100 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src={
                accessibility.enabled && accessibility.highContrast
                  ? '/digiletras-logo-light.svg'
                  : '/digiletras-logo.svg'
              }
              alt="DIGILETRAS"
              className="logo-interactive h-12 sm:h-14 lg:h-[72px] w-auto object-contain shrink-0"
            />
            <h1 className="sr-only">DIGILETRAS</h1>
            <div className="hidden xs:block sm:block border-l border-blue-200/80 pl-3 sm:pl-4">
              <p className="text-xs sm:text-sm font-semibold text-slate-600 hc-text-muted leading-tight">
                Una aplicación de{' '}
                <span className="font-extrabold text-[#1E4FA3] hc-text-primary">
                  DIGISCHOOL
                </span>
              </p>
              <span className="mt-1 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1E4FA3] border border-blue-100">
                Lee, escribe y crece
              </span>
            </div>
          </div>
        </div>

        {/* Derecha: Audio rápido, Notificaciones y Perfil */}
        <div className="flex items-center gap-2 sm:gap-4">
          {accessibility.enabled && accessibility.audioEnabled && (
            <button
              type="button"
              onClick={handleReadSummary}
              aria-label={isSpeaking ? 'Detener lectura en voz alta' : 'Escuchar resumen de la pantalla'}
              title={isSpeaking ? 'Detener audio' : 'Escuchar resumen en voz alta'}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                isSpeaking
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-blue-50 text-[#1E4FA3] hover:bg-blue-100 border border-blue-200'
              }`}
            >
              {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{isSpeaking ? 'Detener' : 'Escuchar'}</span>
            </button>
          )}

          {/* Campana de notificaciones */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-expanded={notifOpen}
              aria-label={`Notificaciones (${unreadCount} sin leer)`}
              className="relative rounded-full p-2 text-[#12316B] hover:bg-blue-50 transition"
            >
              <Bell className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute right-1 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-extrabold text-white ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                role="region"
                aria-label="Lista de notificaciones"
                className="hc-surface absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl z-50"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h2 className="font-display text-sm font-extrabold text-[#12316B]">
                    Notificaciones
                  </h2>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markNotificationsRead}
                      className="text-xs font-bold text-[#2B6CE6] hover:underline"
                    >
                      Marcar leídas
                    </button>
                  )}
                </div>
                <ul className="mt-2 space-y-2.5">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`rounded-xl p-2.5 text-xs ${
                        n.unread ? 'bg-blue-50/80 border border-blue-100' : 'bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#12316B]">{n.title}</span>
                        <span className="text-[10px] text-slate-500">{n.time}</span>
                      </div>
                      <p className="mt-1 text-slate-600 hc-text-muted">{n.message}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Perfil del estudiante */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-label="Opciones de perfil de Juan"
              className="flex items-center gap-2.5 rounded-2xl py-1 pl-1 pr-2 hover:bg-blue-50/80 transition"
            >
              <StudentAvatarSvg className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full ring-2 ring-blue-100" />
              <div className="hidden sm:block text-left">
                <div className="flex items-center gap-1">
                  <span className="font-display text-sm font-extrabold text-[#12316B]">
                    Hola, {student.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                </div>
                <p className="text-xs font-semibold text-slate-500 hc-text-muted">
                  {student.grade}
                </p>
              </div>
            </button>

            {profileOpen && (
              <div
                role="menu"
                aria-label="Menú de cuenta"
                className="hc-surface absolute right-0 mt-2 w-60 rounded-2xl border border-blue-100 bg-white p-2 shadow-xl z-50"
              >
                <div className="px-3 py-2 border-b border-slate-100 sm:hidden">
                  <p className="font-display text-sm font-extrabold text-[#12316B]">
                    Hola, {student.name}
                  </p>
                  <p className="text-xs text-slate-500">{student.grade}</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenProfile();
                  }}
                  className="w-full rounded-xl px-3 py-2 text-left text-xs font-bold text-[#12316B] hover:bg-blue-50"
                >
                  Ver perfil y ruta de {student.name}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenTeacher();
                  }}
                  className="w-full rounded-xl px-3 py-2 text-left text-xs font-bold text-[#7A3EE8] hover:bg-purple-50"
                >
                  Panel del Docente
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
