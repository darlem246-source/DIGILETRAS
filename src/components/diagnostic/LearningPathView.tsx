import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Info,
  Lock,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  buildRouteLevelsWithStatus,
  getPositiveAreaMessage,
  MASTERY_MIN_CORRECT,
  ROUTE_LEVELS,
} from '../../utils/levelAssigner';
import { DIAGNOSTIC_AREAS } from '../../data/diagnosticData';

interface LearningPathViewProps {
  onStartOrRepeatQuiz: () => void;
  onBackHome: () => void;
}

// Vista de resultados del diagnóstico y Ruta Personalizada de 5 niveles
export const LearningPathView: React.FC<LearningPathViewProps> = ({
  onStartOrRepeatQuiz,
  onBackHome,
}) => {
  const {
    student,
    latestDiagnostic,
    clearDiagnosticData,
    accessibility,
    speak,
    reading,
    writing,
    levelDone,
  } = useApp();

  const simple = accessibility.simpleLanguage;
  const routeLevels = buildRouteLevelsWithStatus(student.routeLevelNumber).map(
    (lvl) =>
      lvl.status === 'actual' && levelDone(lvl.number)
        ? { ...lvl, status: 'completado' as const }
        : lvl
  );
  const hasData =
    !!latestDiagnostic ||
    Object.keys(reading).length > 0 ||
    Object.keys(writing).length > 0;
  const currentLevelDef = ROUTE_LEVELS.find(
    (l) => l.number === student.routeLevelNumber
  );

  const handleReadResults = () => {
    if (!latestDiagnostic || !currentLevelDef) {
      speak(
        'Todavía no has realizado tu diagnóstico inicial. Toca el botón Realizar Quiz para descubrir tu nivel de ruta.'
      );
      return;
    }
    speak(
      `Orientación inicial de ${student.name}. Tu puntaje general es ${latestDiagnostic.overallScore} por ciento. Tu nivel de ruta actual es el nivel ${currentLevelDef.number} de 5: ${currentLevelDef.title}. ${currentLevelDef.description}`
    );
  };

  return (
    <div className="space-y-6">
      {/* Encabezado de navegación y acciones */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-full bg-white border border-blue-100 px-4 py-2 text-xs sm:text-sm font-extrabold text-[#12316B] shadow-xs hover:bg-blue-50 transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al Inicio</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {accessibility.enabled && accessibility.audioEnabled && (
            <button
              type="button"
              onClick={handleReadResults}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-2 text-xs font-extrabold text-[#1E4FA3] hover:bg-blue-100 transition"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Escuchar resumen</span>
            </button>
          )}
          <button
            type="button"
            onClick={onStartOrRepeatQuiz}
            className="hc-btn-primary inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7A3EE8] to-[#9333EA] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-md hover:brightness-105 transition"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{latestDiagnostic ? 'Repetir diagnóstico' : 'Realizar Quiz'}</span>
          </button>
          {hasData && (
            <button
              type="button"
              onClick={clearDiagnosticData}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-4 py-2 text-xs sm:text-sm font-extrabold text-rose-700 hover:bg-rose-100 transition"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Borrar datos</span>
            </button>
          )}
        </div>
      </div>

      {/* Si aún no hay diagnóstico */}
      {!latestDiagnostic || !currentLevelDef ? (
        <section className="hc-surface rounded-3xl border border-blue-100 bg-white p-6 sm:p-8 shadow-card text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-[#7A3EE8]">
            <Sparkles className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-black text-[#12316B]">
            {simple
              ? '¡Haz tu diagnóstico inicial!'
              : 'Descubre tu Ruta Personalizada en DIGILETRAS'}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-slate-600 hc-text-muted leading-relaxed">
            {simple
              ? 'Responde 15 preguntas cortas. Así sabremos en qué nivel de ruta empezar.'
              : 'Tu grado escolar no limita tu aprendizaje: este diagnóstico breve ubica tu punto de partida real en los 5 niveles de la plataforma.'}
          </p>
          <button
            type="button"
            onClick={onStartOrRepeatQuiz}
            className="hc-btn-primary mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-6 py-3 text-sm font-extrabold text-white shadow-md hover:brightness-105 transition"
          >
            <span>Comenzar diagnóstico ahora</span>
          </button>
        </section>
      ) : (
        <>
          {/* Aviso de orientación inicial */}
          <div
            role="note"
            className="hc-surface-soft flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 px-4 py-3.5 text-xs sm:text-sm font-semibold text-[#1E3A8A]"
          >
            <Info className="h-5 w-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />
            <p>
              <strong>Orientación inicial:</strong>{' '}
              {simple
                ? 'Este resultado solo te ayuda a saber por dónde empezar. No es una nota escolar.'
                : 'Este resultado es una orientación inicial para personalizar tu ruta de aprendizaje; no es una evaluación oficial ni una calificación escolar.'}
            </p>
          </div>

          {/* Resumen principal: Puntaje general + Nivel de ruta */}
          <section className="hc-surface rounded-3xl border border-blue-100 bg-white p-6 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#E0EDFF] hc-surface-soft p-5 text-center border border-blue-100">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E4FA3]">
                  Puntaje general
                </span>
                <span className="mt-1 font-display text-5xl font-black text-[#12316B]">
                  {latestDiagnostic.overallScore}%
                </span>
                <span className="mt-1 text-xs font-bold text-slate-600 hc-text-muted">
                  Intento #{latestDiagnostic.attemptNumber} • {student.grade}
                </span>
              </div>

              <div className="md:col-span-8 space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-200 px-3.5 py-1 text-xs font-extrabold text-[#7A3EE8]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Nivel de ruta actual: Nivel {currentLevelDef.number} de 5
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-[#12316B] hc-text-primary">
                  {currentLevelDef.title}
                </h2>
                <p className="text-sm font-semibold text-slate-600 hc-text-muted leading-relaxed">
                  {simple ? currentLevelDef.descriptionSimple : currentLevelDef.description}
                </p>
                <p className="text-xs font-bold text-[#22A447]">
                  {latestDiagnostic.overallScore === 100
                    ? '¡Increíble resultado! Ya dominas los primeros cuatro niveles y estás listo para crear textos en Producción avanzada.'
                    : `¡Excelente actitud, ${student.name}! Te ubicamos en el primer nivel ideal para seguir creciendo sin importar tu grado.`}
                </p>
              </div>
            </div>
          </section>

          {/* Resultados por las 5 áreas */}
          <section
            aria-labelledby="resultados-areas-titulo"
            className="hc-surface rounded-3xl border border-blue-100 bg-white p-6 shadow-card"
          >
            <h3
              id="resultados-areas-titulo"
              className="font-display text-lg sm:text-xl font-extrabold text-[#12316B] hc-text-primary mb-4"
            >
              Resultados por área
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DIAGNOSTIC_AREAS.map((areaDef) => {
                const areaData = latestDiagnostic.areaScores[areaDef.id];
                return (
                  <article
                    key={areaDef.id}
                    className="hc-surface-soft rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-sm font-extrabold text-[#12316B]">
                          {areaData.label}
                        </h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            areaData.mastered
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {areaData.mastered ? 'Dominada' : 'Por reforzar'}
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between">
                        <span className="font-display text-2xl font-black text-[#12316B]">
                          {areaData.percentage}%
                        </span>
                        <span className="text-xs font-bold text-slate-500 hc-text-muted">
                          {areaData.correct} de {areaData.total} correctas (mín.{' '}
                          {MASTERY_MIN_CORRECT})
                        </span>
                      </div>

                      <div
                        className="hc-progress-track mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
                        role="progressbar"
                        aria-label={areaData.label}
                        aria-valuenow={areaData.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            areaData.mastered ? 'bg-[#22A447]' : 'bg-[#F58A1F]'
                          }`}
                          style={{ width: `${areaData.percentage}%` }}
                        />
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-semibold text-slate-600 hc-text-muted leading-snug">
                      {getPositiveAreaMessage(areaData.correct, areaData.total)}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Mapa de Ruta Personalizada de 5 Niveles */}
      <section
        aria-labelledby="ruta-niveles-titulo"
        className="hc-surface rounded-3xl border border-blue-100 bg-white p-6 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3
            id="ruta-niveles-titulo"
            className="font-display text-lg sm:text-xl font-extrabold text-[#12316B] hc-text-primary"
          >
            Tu Ruta Personalizada (5 Niveles)
          </h3>
          <span className="text-xs font-bold text-slate-500 hc-text-muted">
            Asignada según tu diagnóstico, sin importar tu grado
          </span>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {routeLevels.map((lvl) => {
            const isCompleted = lvl.status === 'completado';
            const isCurrent = lvl.status === 'actual';
            const isLocked = lvl.status === 'bloqueado';

            return (
              <li
                key={lvl.id}
                aria-current={isCurrent ? 'step' : undefined}
                className={`rounded-2xl border p-4 flex flex-col justify-between transition ${
                  isCurrent
                    ? 'border-[#2563EB] bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE] ring-2 ring-[#2563EB]/25 shadow-md'
                    : isCompleted
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-slate-200 bg-slate-50/70 opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-black uppercase tracking-wide text-slate-500">
                      Nivel {lvl.number}
                    </span>
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#22A447] px-2 py-0.5 text-[10px] font-extrabold text-white">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Completado
                      </span>
                    )}
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-2 py-0.5 text-[10px] font-extrabold text-white">
                        <Compass className="h-3 w-3" aria-hidden="true" />
                        Actual
                      </span>
                    )}
                    {isLocked && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-extrabold text-slate-700">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Bloqueado
                      </span>
                    )}
                  </div>

                  <h4 className="font-display text-base font-extrabold text-[#12316B]">
                    {lvl.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-semibold text-slate-600 hc-text-muted leading-relaxed">
                    {simple ? lvl.descriptionSimple : lvl.description}
                  </p>
                </div>

                {isCurrent && (
                  <p className="mt-3 text-[11px] font-extrabold text-[#1E4FA3]">
                    Aquí continúas tu aprendizaje
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
