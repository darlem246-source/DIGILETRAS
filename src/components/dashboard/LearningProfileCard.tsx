import React from 'react';
import { ArrowRight, Compass, Sparkles, Star, Target } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SkillKey } from '../../types/digiletras';
import { ROUTE_LEVELS } from '../../utils/levelAssigner';

interface LearningProfileCardProps {
  onGoToGoal: () => void;
  onStartDiagnostic: () => void;
}

const SKILL_CONFIG: { key: SkillKey; label: string; barClass: string }[] = [
  { key: 'lectura', label: 'Lectura', barClass: 'bg-[#22A447]' },
  { key: 'comprension', label: 'Comprensión', barClass: 'bg-[#2563EB]' },
  { key: 'escritura', label: 'Escritura', barClass: 'bg-[#F58A1F]' },
  { key: 'ortografia', label: 'Ortografía', barClass: 'bg-[#7A3EE8]' },
];

// Tarjeta "Tu Perfil de Aprendizaje": invita al diagnóstico si no existe, o muestra Puntaje general y Nivel de ruta
export const LearningProfileCard: React.FC<LearningProfileCardProps> = ({
  onGoToGoal,
  onStartDiagnostic,
}) => {
  const { student, accessibility } = useApp();
  const hasDiagnostic =
    student.overallScore !== null &&
    student.skills !== null &&
    student.routeLevelNumber !== null;

  const currentLevelDef = ROUTE_LEVELS.find(
    (l) => l.number === student.routeLevelNumber
  );

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const score = student.overallScore ?? 0;
  const progressOffset = circumference - (score / 100) * circumference;

  return (
    <section
      aria-labelledby="perfil-aprendizaje-titulo"
      className="hc-surface h-full rounded-3xl border border-blue-100/80 bg-white p-5 sm:p-6 shadow-card flex flex-col justify-between"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-500">
            <Target className="h-5 w-5" />
          </span>
          <h2
            id="perfil-aprendizaje-titulo"
            className="font-display text-lg sm:text-xl font-extrabold text-[#12316B] hc-text-primary"
          >
            Tu Perfil de Aprendizaje
          </h2>
        </div>

        {hasDiagnostic && currentLevelDef && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200/80 px-3 py-1 text-xs font-extrabold text-[#7A3EE8]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Nivel de ruta: {currentLevelDef.number}/5 — {currentLevelDef.title}
            </span>
          </span>
        )}
      </div>

      {!hasDiagnostic ? (
        // Estado sin diagnóstico previo: invita a realizarlo sin inventar porcentajes
        <div className="hc-surface-soft flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-[#EFF6FF] to-[#F5F3FF] p-5">
          <div className="flex items-start gap-3.5 text-center sm:text-left flex-col sm:flex-row items-center sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7A3EE8] shadow-xs">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#12316B]">
                {accessibility.simpleLanguage
                  ? '¡Descubre por dónde empezar!'
                  : '¡Aún no tenemos tu diagnóstico inicial!'}
              </h3>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600 hc-text-muted leading-relaxed">
                {accessibility.simpleLanguage
                  ? 'Responde 15 preguntas cortas para conocer tu Puntaje general y tu Nivel de ruta.'
                  : 'Responde 15 preguntas cortas para descubrir tu Puntaje general y ubicarte en el Nivel de ruta ideal para ti.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartDiagnostic}
            className="hc-btn-primary inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#7A3EE8] to-[#9333EA] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-purple-500/25 hover:brightness-105 active:scale-[0.98] transition"
          >
            <span>Realizar Quiz</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Anillo circular del Puntaje general */}
          <div className="md:col-span-3 flex flex-col items-center justify-center">
            <div className="relative h-28 w-28 flex items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 108 108" aria-hidden="true">
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#16B886" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                <circle
                  cx="54"
                  cy="54"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="11"
                />
                <circle
                  cx="54"
                  cy="54"
                  r={radius}
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={progressOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
                <span className="font-display text-2xl font-black text-[#12316B] leading-none">
                  {score}%
                </span>
                <span className="mt-1 text-[10px] font-extrabold leading-tight text-slate-500 hc-text-muted">
                  Puntaje general
                </span>
              </div>
            </div>
          </div>

          {/* Barras de Habilidades */}
          <div className="md:col-span-5">
            <p className="mb-2.5 text-sm font-extrabold text-[#12316B]">
              {accessibility.simpleLanguage ? 'Tus habilidades hoy:' : 'Habilidades:'}
            </p>
            <div className="space-y-2.5">
              {SKILL_CONFIG.map((skill) => {
                const value = student.skills?.[skill.key] ?? 0;
                return (
                  <div key={skill.key} className="grid grid-cols-[96px_1fr_36px] items-center gap-2.5">
                    <span className="text-xs sm:text-sm font-bold text-slate-700 hc-text-muted">
                      {skill.label}
                    </span>
                    <div
                      className="hc-progress-track h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={skill.label}
                      aria-valuenow={value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className={`h-full rounded-full ${skill.barClass} transition-all duration-500`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <span className="text-right text-xs font-extrabold text-[#12316B]">
                      {value}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recuadro Siguiente meta */}
          <div className="md:col-span-4 rounded-2xl bg-[#EFF5FF] hc-surface-soft border border-blue-100 p-4 text-center flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#12316B]">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>Siguiente meta:</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-700 hc-text-muted leading-snug">
              {accessibility.simpleLanguage ? student.nextGoalSimple : student.nextGoal}
            </p>
            <button
              type="button"
              onClick={onGoToGoal}
              className="hc-btn-primary mt-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-6 py-2 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-blue-500/25 hover:brightness-105 active:scale-[0.98] transition"
            >
              ¡Vamos!
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
