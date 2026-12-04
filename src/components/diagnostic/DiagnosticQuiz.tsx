import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../../data/diagnosticData';
import { useApp } from '../../context/AppContext';
import { DiagnosticAnswersMap } from '../../utils/levelAssigner';

interface DiagnosticQuizProps {
  onFinish: () => void;
  onCancel: () => void;
}

const DIFFICULTY_LABEL = {
  facil: { text: 'Fácil', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  media: { text: 'Media', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  dificil: { text: 'Difícil', badge: 'bg-purple-50 text-[#7A3EE8] border-purple-200' },
};

// Diagnóstico inicial interactivo: 15 preguntas, una por pantalla
export const DiagnosticQuiz: React.FC<DiagnosticQuizProps> = ({
  onFinish,
  onCancel,
}) => {
  const {
    accessibility,
    updateAccessibility,
    speak,
    stopSpeech,
    isSpeaking,
    saveDiagnosticResult,
  } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswersMap>({});

  const question = DIAGNOSTIC_QUESTIONS[currentIndex];
  const total = DIAGNOSTIC_QUESTIONS.length;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);
  const simple = accessibility.simpleLanguage;

  const currentAnswer = answers[question.id];
  const selectedTokens = Array.isArray(currentAnswer) ? currentAnswer : [];
  const availableTokens = (question.orderTokens ?? []).filter(
    (t) => !selectedTokens.includes(t)
  );

  const isAnswered =
    question.type === 'choice'
      ? typeof currentAnswer === 'number'
      : selectedTokens.length === (question.orderTokens?.length ?? 0);

  const handleSelectOption = (idx: number) => {
    setAnswers((prev) => ({ ...prev, [question.id]: idx }));
  };

  const handleAddToken = (token: string) => {
    if (selectedTokens.includes(token)) return;
    setAnswers((prev) => ({
      ...prev,
      [question.id]: [...selectedTokens, token],
    }));
  };

  const handleRemoveToken = (token: string) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: selectedTokens.filter((t) => t !== token),
    }));
  };

  const handleResetOrder = () => {
    setAnswers((prev) => ({ ...prev, [question.id]: [] }));
  };

  const handleListenQuestion = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const promptText = simple ? question.promptSimple : question.prompt;
    const readingPart = question.readingText
      ? `Lee este texto: ${question.readingText}. `
      : '';
    const optionsPart =
      question.type === 'choice' && question.options
        ? ` Opciones: ${question.options
            .map((opt, idx) => `Opción ${idx + 1}: ${opt}`)
            .join('. ')}.`
        : question.orderTokens
          ? ` Bloques disponibles: ${question.orderTokens.join(', ')}.`
          : '';

    speak(`${question.areaLabel}. ${readingPart}${promptText}${optionsPart}`);
  };

  const handleNext = () => {
    stopSpeech();
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }
    saveDiagnosticResult(answers);
    onFinish();
  };

  const handlePrev = () => {
    stopSpeech();
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const diffInfo = DIFFICULTY_LABEL[question.difficulty];

  return (
    <section
      aria-labelledby="diagnostico-titulo"
      className="mx-auto max-w-3xl space-y-5"
    >
      {/* Barra superior de navegación y progreso */}
      <div className="hc-surface rounded-3xl border border-blue-100 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onCancel();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-extrabold text-[#12316B] hover:bg-blue-50 transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al Inicio</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Botón rápido de lenguaje sencillo */}
            <button
              type="button"
              role="switch"
              aria-checked={simple}
              onClick={() =>
                updateAccessibility({ enabled: true, simpleLanguage: !simple })
              }
              className={`rounded-full border px-3 py-1.5 text-xs font-extrabold transition ${
                simple
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-blue-50'
              }`}
            >
              Lenguaje sencillo: {simple ? 'Sí' : 'No'}
            </button>

            {/* Botón escuchar pregunta */}
            <button
              type="button"
              onClick={handleListenQuestion}
              disabled={!accessibility.audioEnabled}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                isSpeaking
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-[#1E4FA3] text-white hover:bg-[#163D85] disabled:opacity-50'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isSpeaking ? 'Detener audio' : 'Escuchar pregunta'}</span>
            </button>
          </div>
        </div>

        {/* Progreso visual */}
        <div className="flex items-center justify-between text-xs font-extrabold text-[#12316B] mb-1.5">
          <span>
            Pregunta {currentIndex + 1} de {total}
          </span>
          <span>{progressPercent}% completado</span>
        </div>
        <div
          className="hc-progress-track h-3 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label="Progreso del diagnóstico"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#7A3EE8] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Tarjeta de pregunta actual */}
      <article className="hc-surface rounded-3xl border border-blue-100 bg-white p-6 sm:p-8 shadow-card">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-extrabold text-[#1E4FA3]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{question.areaLabel}</span>
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${diffInfo.badge}`}
          >
            Dificultad: {diffInfo.text}
          </span>
        </div>

        {/* Texto de lectura (solo en comprensión lectora) */}
        {question.readingText && (
          <div className="hc-surface-soft mb-5 rounded-2xl border border-blue-100 bg-[#EFF6FF] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#1E4FA3] mb-1.5">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Lee con atención</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#12316B] leading-relaxed">
              {question.readingText}
            </p>
          </div>
        )}

        <h2
          id="diagnostico-titulo"
          className="font-display text-xl sm:text-2xl font-black text-[#12316B] hc-text-primary leading-snug"
        >
          {simple ? question.promptSimple : question.prompt}
        </h2>

        {/* Pregunta de selección múltiple */}
        {question.type === 'choice' && question.options && (
          <div
            className="mt-5 space-y-3"
            role="radiogroup"
            aria-label="Opciones de respuesta"
          >
            {question.options.map((opt, idx) => {
              const selected = currentAnswer === idx;
              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                    selected
                      ? 'border-[#2563EB] bg-blue-50 text-[#12316B] shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                        selected
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-slate-100 text-[#12316B]'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-bold">{opt}</span>
                  </span>
                  {selected && (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Pregunta de ordenar oración (Redacción #14) */}
        {question.type === 'order' && question.orderTokens && (
          <div className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold text-slate-600 hc-text-muted">
                  Tu oración ordenada (toca un bloque para quitarlo):
                </span>
                {selectedTokens.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetOrder}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB] hover:underline"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reiniciar orden</span>
                  </button>
                )}
              </div>

              <div
                aria-label="Oración armada"
                className="hc-surface-soft min-h-[68px] flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-3.5"
              >
                {selectedTokens.length === 0 ? (
                  <span className="text-xs sm:text-sm font-semibold text-slate-400">
                    Toca los bloques de abajo en el orden correcto...
                  </span>
                ) : (
                  selectedTokens.map((token, idx) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => handleRemoveToken(token)}
                      aria-label={`Quitar bloque ${idx + 1}: ${token}`}
                      className="rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs hover:bg-[#1E4FA3] transition"
                    >
                      {idx + 1}. {token}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold text-slate-600 hc-text-muted mb-2">
                Bloques disponibles:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {availableTokens.length === 0 ? (
                  <span className="text-xs font-bold text-[#22A447]">
                    ¡Ya colocaste todos los bloques! Revisa el orden y continúa.
                  </span>
                ) : (
                  availableTokens.map((token) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => handleAddToken(token)}
                      className="rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-extrabold text-[#12316B] hover:border-[#2563EB] hover:bg-blue-50 transition"
                    >
                      + {token}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navegación entre preguntas */}
        <div className="mt-7 flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#12316B] hover:bg-slate-50 disabled:opacity-40 transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!isAnswered}
            className="hc-btn-primary inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7A3EE8] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:brightness-105 disabled:opacity-40 transition"
          >
            <span>
              {currentIndex === total - 1
                ? 'Ver mi ruta y resultados'
                : 'Siguiente'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </article>
    </section>
  );
};
