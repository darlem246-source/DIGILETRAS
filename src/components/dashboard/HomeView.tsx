import React from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WelcomeStudentSvg } from '../illustrations/WelcomeStudentSvg';
import { LearningProfileCard } from './LearningProfileCard';
import { ProgressChartCard } from './ProgressChartCard';
import { ActivitiesGrid } from './ActivitiesGrid';
import { BadgesCard } from './BadgesCard';
import { AccessibilityCard } from './AccessibilityCard';
import { FooterTipsRow } from './FooterTipsRow';

interface HomeViewProps {
  onOpenHelp: () => void;
  onStartDiagnostic: () => void;
  onOpenRoute: () => void;
  onOpenSection: (section: 'lectura' | 'escritura' | 'misiones') => void;
}

// Pantalla principal (Inicio) basada en el boceto de DIGILETRAS
export const HomeView: React.FC<HomeViewProps> = ({
  onOpenHelp,
  onStartDiagnostic,
  onOpenRoute,
  onOpenSection,
}) => {
  const { accessibility, speak } = useApp();

  const welcomeTitle = accessibility.simpleLanguage
    ? '¡Bienvenido a DIGILETRAS!'
    : '¡Bienvenido a tu plataforma de alfabetización!';
  const welcomeSubtitle = accessibility.simpleLanguage
    ? 'Lee, escribe y aprende paso a paso.'
    : 'Descubre, aprende y avanza a tu propio ritmo.';

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Banner de bienvenida con ilustración original */}
      <section
        aria-labelledby="bienvenida-titulo"
        className="hc-surface-soft relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-[#D3E9FF] via-[#E9F3FF] to-[#D7EBFF] px-6 py-6 sm:px-8 sm:py-7 shadow-soft"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
          <div className="md:col-span-7 z-10">
            <h2
              id="bienvenida-titulo"
              className="font-display text-2xl sm:text-3xl lg:text-[32px] font-black leading-tight text-[#12316B] hc-text-primary"
            >
              {welcomeTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base font-bold text-[#1E407A] hc-text-muted">
              {welcomeSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#1E4FA3] shadow-xs">
                Politécnico Ciudad del Conocimiento • Lee, escribe y crece
              </span>
              {accessibility.enabled && accessibility.audioEnabled && (
                <button
                  type="button"
                  onClick={() => speak(`${welcomeTitle}. ${welcomeSubtitle}`)}
                  aria-label="Escuchar mensaje de bienvenida"
                  className="inline-flex items-center gap-1 rounded-full bg-[#1E4FA3] px-3 py-1 text-xs font-bold text-white hover:bg-[#163D85] transition"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Escuchar</span>
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-64 sm:w-80 md:w-full max-w-[340px]">
              <WelcomeStudentSvg />
            </div>
          </div>
        </div>
      </section>

      {/* Fila central: Perfil de Aprendizaje + Gráfico de Progreso real */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6">
        <div className="xl:col-span-7">
          <LearningProfileCard
            onStartDiagnostic={onStartDiagnostic}
            onGoToGoal={onOpenRoute}
          />
        </div>
        <div className="xl:col-span-5">
          <ProgressChartCard />
        </div>
      </div>

      {/* Fila inferior: Tus Actividades (izq) + Insignias y Accesibilidad (der) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="xl:col-span-8">
          <ActivitiesGrid
            onStartQuiz={onStartDiagnostic}
            onSelectActivity={(id) =>
              onOpenSection(id === 'desafios' ? 'misiones' : (id as 'lectura' | 'escritura'))
            }
          />
        </div>
        <div className="xl:col-span-4 space-y-5">
          <BadgesCard onViewAll={() => onOpenSection('misiones')} />
          <AccessibilityCard />
        </div>
      </div>

      {/* Fila pie: Consejo del día y Ayuda */}
      <FooterTipsRow onOpenHelp={onOpenHelp} />
    </div>
  );
};
