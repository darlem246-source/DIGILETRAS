import React from 'react';
import {
  BarChart3,
  BookOpen,
  Home,
  PenLine,
  Settings,
  Star,
  User,
  X,
} from 'lucide-react';
import { NavSection } from '../../types/digiletras';
import { useApp } from '../../context/AppContext';
import { CityOfKnowledgeLogo, TrophyIllustration } from '../illustrations/BrandAssets';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSection: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'perfil', label: 'Mi Perfil', icon: User },
  { id: 'lectura', label: 'Lectura', icon: BookOpen },
  { id: 'escritura', label: 'Escritura', icon: PenLine },
  { id: 'misiones', label: 'Misiones', icon: Star },
  { id: 'progreso', label: 'Progreso', icon: BarChart3 },
  { id: 'configuracion', label: 'Configuración', icon: Settings },
];

// Menú lateral azul oscuro adaptable a escritorio, tableta y celular
export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onCloseMobile,
  onSelectSection,
}) => {
  const { activeSection, accessibility } = useApp();

  const handleNavClick = (id: NavSection) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="hc-sidebar flex h-full w-64 flex-col justify-between bg-gradient-to-b from-[#133575] via-[#102E66] to-[#0B224D] px-4 py-5 text-white select-none">
      <div>
        {/* Botón de cierre solo en pantallas pequeñas */}
        <div className="flex justify-end lg:hidden mb-1">
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Cerrar menú lateral"
            className="rounded-xl p-1.5 text-blue-100 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Emblema Politécnico Ciudad del Conocimiento */}
        <div className="flex flex-col items-center text-center pb-5 border-b border-white/10">
          <CityOfKnowledgeLogo className="w-16 h-12 mb-1.5" />
          <p className="font-display text-lg font-extrabold leading-tight tracking-tight text-white">
            Ciudad del
            <br />
            Conocimiento
          </p>
          <p className="mt-1 text-[11px] font-medium text-blue-200">
            Aprender • Crear • Crecer
          </p>
        </div>

        {/* Enlaces principales de navegación */}
        <nav aria-label="Menú principal" className="mt-5 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isStar = item.id === 'misiones';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-left text-[15px] font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2D74F7] to-[#3B82F6] text-white shadow-lg shadow-blue-950/40'
                    : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive
                      ? 'text-white'
                      : isStar
                        ? 'text-amber-300'
                        : 'text-blue-300 group-hover:text-white'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tarjeta motivacional inferior */}
      <div className="mt-6 rounded-3xl bg-gradient-to-b from-[#173E87] to-[#0D2759] p-4 text-center border border-white/10 shadow-inner">
        <p className="font-display text-base font-extrabold leading-snug text-white">
          ¡Tú puedes
          <br />
          lograrlo!
        </p>
        <div className="my-2 flex justify-center">
          <TrophyIllustration className="h-16 w-16" />
        </div>
        {/* Versión con letras claras y fondo transparente ocupando casi todo el ancho */}
        <div className="mt-2 flex justify-center px-1">
          <img
            src="/digiletras-logo-light.svg"
            alt="DIGILETRAS"
            className="logo-interactive w-full max-w-[204px] h-auto object-contain"
          />
        </div>
        <p className="mt-2 text-[11px] font-medium text-blue-200">
          {accessibility.simpleLanguage
            ? 'Lee, escribe y crece'
            : 'Tu aliado en el aprendizaje'}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Barra lateral fija en escritorio */}
      <aside className="hidden lg:block lg:shrink-0" aria-label="Navegación lateral">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Menú deslizable para tableta y celular */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Menú de navegación">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full overflow-y-auto shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
