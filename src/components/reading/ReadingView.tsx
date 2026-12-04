import React, { useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { READING_LESSONS } from '../../data/readingData';
import { useReader } from '../../hooks/useReader';
import { GlossaryTerm, ReadingLesson } from '../../types/digiletras';
import { LevelNumber } from '../../utils/routeProgress';
import { LevelTabs } from './LevelTabs';

const LETTER = /[\p{L}\p{N}]/u;

interface Segment {
  text: string;
  start: number;
  term?: GlossaryTerm;
}

// Divide una oración en palabras y marca las que están en el glosario
function segment(sentence: string, glossary: GlossaryTerm[]): Segment[] {
  const lower = sentence.toLowerCase();
  const marks = glossary
    .map((term) => ({ term, start: lower.indexOf(term.term.toLowerCase()) }))
    .filter(
      (m) =>
        m.start >= 0 &&
        !LETTER.test(sentence[m.start - 1] ?? '') &&
        !LETTER.test(sentence[m.start + m.term.term.length] ?? '')
    )
    .sort((a, b) => a.start - b.start);

  const parts: Segment[] = [];
  const addPlain = (from: number, to: number) => {
    let offset = from;
    for (const piece of sentence.slice(from, to).split(/(\s+)/)) {
      if (piece) parts.push({ text: piece, start: offset });
      offset += piece.length;
    }
  };
  let pos = 0;
  for (const m of marks) {
    addPlain(pos, m.start);
    pos = m.start + m.term.term.length;
    parts.push({ text: sentence.slice(m.start, pos), start: m.start, term: m.term });
  }
  addPlain(pos, sentence.length);
  return parts;
}

const Lesson: React.FC<{ lesson: ReadingLesson }> = ({ lesson }) => {
  const { accessibility, updateAccessibility, reading, saveReading, announce } = useApp();
  const audioOn = accessibility.enabled && accessibility.audioEnabled;
  const reader = useReader(lesson.sentences, accessibility.speechRate);
  const [term, setTerm] = useState<GlossaryTerm | null>(null);
  const saved = reading[lesson.levelNumber];
  const answers = saved?.selectedAnswers ?? {};
  const checked = saved?.checked ?? false;
  const answered = lesson.questions.every((q) => answers[q.id] !== undefined);
  const simple = accessibility.simpleLanguage;

  const choose = (questionId: string, option: number) =>
    saveReading(lesson.levelNumber, {
      selectedAnswers: { ...answers, [questionId]: option },
      checked: false,
      correctCount: 0,
      passed: saved?.passed ?? false,
    });

  const check = () => {
    const correct = lesson.questions.filter(
      (q) => answers[q.id] === q.correctOptionIndex
    ).length;
    saveReading(lesson.levelNumber, {
      selectedAnswers: answers,
      checked: true,
      correctCount: correct,
      passed: (saved?.passed ?? false) || correct >= 2,
    });
    announce(`Acertaste ${correct} de ${lesson.questions.length} preguntas.`);
  };

  const retry = () =>
    saveReading(lesson.levelNumber, {
      selectedAnswers: {},
      checked: false,
      correctCount: 0,
      passed: saved?.passed ?? false,
    });

  const control =
    'inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-extrabold text-[#1E4FA3] hover:bg-blue-100 disabled:opacity-50';

  return (
    <>
      <section className="hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-7 shadow-card">
        <h2 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">
          {lesson.title}
        </h2>

        {!reader.supported ? (
          <p role="alert" className="mt-3 text-sm font-bold">
            Este navegador no permite leer en voz alta.
          </p>
        ) : !audioOn ? (
          <p className="mt-3 text-sm font-bold">
            El audio está desactivado. Actívalo en Accesibilidad, en Inicio.
          </p>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" className={control} onClick={reader.play} disabled={reader.status === 'leyendo'}>
              {reader.status === 'pausado' ? <Play className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {reader.status === 'pausado' ? 'Continuar' : 'Escuchar'}
            </button>
            <button type="button" className={control} onClick={reader.pause} disabled={reader.status !== 'leyendo'}>
              <Pause className="h-4 w-4" /> Pausar
            </button>
            <button type="button" className={control} onClick={reader.stop} disabled={reader.status === 'detenido'}>
              <Square className="h-4 w-4" /> Detener
            </button>
            <label className="flex items-center gap-2 text-sm font-bold">
              Velocidad
              <select
                value={accessibility.speechRate}
                onChange={(e) => {
                  reader.stop();
                  updateAccessibility({ speechRate: Number(e.target.value) });
                }}
                className="rounded-xl border border-blue-200 bg-white px-2 py-1.5 text-[#12316B]"
              >
                {Array.from(new Set([0.75, 1, 1.25, accessibility.speechRate]))
                  .sort()
                  .map((r) => (
                    <option key={r} value={r}>
                      {r}x
                    </option>
                  ))}
              </select>
            </label>
          </div>
        )}
        {audioOn && reader.noSpanishVoice && (
          <p role="alert" className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-900">
            No encontramos una voz en español en este equipo. La pronunciación puede sonar mal.
          </p>
        )}

        <p className="mt-5 text-lg leading-loose font-medium">
          {lesson.sentences.map((s, i) => (
            <span key={i} className={reader.sentence === i ? 'lectura-oracion' : undefined}>
              {segment(s, lesson.glossary).map((part) => {
                const active =
                  reader.sentence === i &&
                  reader.charIndex >= part.start &&
                  reader.charIndex < part.start + part.text.length &&
                  part.text.trim() !== '';
                const cls = active ? 'lectura-palabra' : '';
                return part.term ? (
                  <button
                    key={part.start}
                    type="button"
                    aria-label={`${part.text}: ver significado`}
                    onClick={() => setTerm(part.term!)}
                    className={`font-extrabold underline decoration-dotted underline-offset-4 text-[#7A3EE8] hc-text-primary ${cls}`}
                  >
                    {part.text}
                  </button>
                ) : (
                  <span key={part.start} className={cls}>
                    {part.text}
                  </span>
                );
              })}{' '}
            </span>
          ))}
        </p>

        <div aria-live="polite" className="mt-3">
          {term ? (
            <p className="hc-surface-soft rounded-2xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-semibold">
              <strong>{term.term}:</strong> {term.meaning}
            </p>
          ) : (
            <p className="text-xs font-bold text-slate-500 hc-text-muted">
              Toca una palabra subrayada para ver su significado.
            </p>
          )}
        </div>
      </section>

      <section className="hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-7 shadow-card space-y-5">
        <h3 className="font-display text-xl font-extrabold text-[#12316B] hc-text-primary">
          Preguntas de comprensión
        </h3>
        {lesson.questions.map((q, n) => {
          const ok = answers[q.id] === q.correctOptionIndex;
          return (
            <fieldset key={q.id} className="space-y-2">
              <legend className="mb-2 font-extrabold">
                {n + 1}. {simple ? q.promptSimple : q.prompt}
              </legend>
              {q.options.map((option, i) => (
                <label
                  key={option}
                  className="hc-surface-soft flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold"
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === i}
                    disabled={checked}
                    onChange={() => choose(q.id, i)}
                  />
                  {option}
                </label>
              ))}
              {checked && (
                <p className={`text-sm font-bold ${ok ? 'text-emerald-700' : 'text-amber-800'} hc-text-muted`}>
                  {ok ? '✓ ¡Correcto! ' : '✗ Todavía no. '}
                  {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}

        <div className="flex flex-wrap items-center gap-3">
          {checked ? (
            <button type="button" className={control} onClick={retry}>
              Reintentar
            </button>
          ) : (
            <button
              type="button"
              disabled={!answered}
              onClick={check}
              className="hc-btn-primary rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-extrabold text-white disabled:opacity-50"
            >
              Revisar respuestas
            </button>
          )}
          <p role="status" className="text-sm font-bold">
            {checked && `Acertaste ${saved?.correctCount} de ${lesson.questions.length}. `}
            {saved?.passed
              ? 'Lectura de este nivel aprobada.'
              : 'Necesitas 2 respuestas correctas.'}
          </p>
        </div>
      </section>
    </>
  );
};

export const ReadingView: React.FC<{ onOpenWriting: () => void }> = ({ onOpenWriting }) => {
  const { currentLevel } = useApp();
  const [level, setLevel] = useState<LevelNumber>(currentLevel);
  const lesson = READING_LESSONS.find((l) => l.levelNumber === level)!;

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">
        Lectura Interactiva
      </h1>
      <LevelTabs selected={level} onSelect={setLevel} />
      <Lesson key={level} lesson={lesson} />
      <button type="button" onClick={onOpenWriting} className="text-sm font-extrabold text-[#2563EB] underline">
        Ir al Laboratorio de Escritura →
      </button>
    </div>
  );
};
