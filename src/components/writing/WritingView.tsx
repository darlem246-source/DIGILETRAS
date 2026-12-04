import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WRITING_ACTIVITIES } from '../../data/writingData';
import { WritingActivity, WritingActivityProgress } from '../../types/digiletras';
import { LevelNumber } from '../../utils/routeProgress';
import {
  checkCompleteActivity,
  checkCorrectionActivity,
  checkOrderActivity,
  checkParagraphActivity,
} from '../../utils/writingFeedback';
import { LevelTabs } from '../reading/LevelTabs';

const EMPTY: WritingActivityProgress = {
  draft: null,
  completed: false,
  feedbackItems: [],
  passed: false,
};

const chip =
  'hc-surface-soft rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-extrabold text-[#12316B] hover:bg-blue-100';

const Activity: React.FC<{ activity: WritingActivity }> = ({ activity }) => {
  const { accessibility, writing, saveWriting, announce, speak } = useApp();
  const saved = writing[activity.id] ?? EMPTY;
  const instruction = accessibility.simpleLanguage
    ? activity.instructionSimple
    : activity.instruction;

  const picked = Array.isArray(saved.draft) ? saved.draft : [];
  const option = typeof saved.draft === 'number' ? saved.draft : null;
  const text =
    typeof saved.draft === 'string'
      ? saved.draft
      : activity.type === 'corregir'
        ? activity.originalText ?? ''
        : '';

  // Cambiar el borrador borra la retroalimentación anterior
  const setDraft = (draft: WritingActivityProgress['draft']) =>
    saveWriting(activity.id, { ...saved, draft, feedbackItems: [], passed: false });

  const check = () => {
    const result =
      activity.type === 'ordenar'
        ? checkOrderActivity(activity, picked)
        : activity.type === 'completar'
          ? checkCompleteActivity(activity, option)
          : activity.type === 'corregir'
            ? checkCorrectionActivity(activity, text)
            : checkParagraphActivity(activity, text);
    saveWriting(activity.id, {
      draft: activity.type === 'corregir' ? text : saved.draft,
      completed: saved.completed || result.passed,
      passed: result.passed,
      feedbackItems: result.feedbackItems,
    });
    announce(result.feedbackItems.join(' '));
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <article className="hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-7 shadow-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold text-[#12316B] hc-text-primary">
          {activity.orderIndex}. {activity.title}
        </h2>
        {saved.completed && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            ✓ Terminada
          </span>
        )}
      </div>
      <p className="text-sm font-semibold">{instruction}</p>
      {accessibility.enabled && accessibility.audioEnabled && (
        <button type="button" className="text-sm font-extrabold text-[#2563EB] underline" onClick={() => speak(instruction)}>
          Escuchar instrucción
        </button>
      )}

      {activity.type === 'ordenar' && (
        <div className="space-y-3">
          <div aria-label="Tu oración" role="group" className="flex min-h-14 flex-wrap gap-2 rounded-2xl border-2 border-dashed border-blue-200 p-2">
            {picked.length === 0 && <span className="p-2 text-sm text-slate-500 hc-text-muted">Toca las fichas en orden.</span>}
            {picked.map((token) => (
              <button key={token} type="button" className={chip} aria-label={`Quitar ${token}`} onClick={() => setDraft(picked.filter((t) => t !== token))}>
                {token} ✕
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Fichas disponibles">
            {activity.tokens!.filter((t) => !picked.includes(t)).map((token) => (
              <button key={token} type="button" className={chip} onClick={() => setDraft([...picked, token])}>
                {token}
              </button>
            ))}
          </div>
        </div>
      )}

      {activity.type === 'completar' && (
        <fieldset className="space-y-3">
          <legend className="mb-3 text-lg font-bold">
            {activity.sentenceBefore} _______{activity.sentenceAfter?.startsWith('.') || activity.sentenceAfter?.startsWith(',') ? '' : ' '}
            {activity.sentenceAfter}
          </legend>
          <div className="flex flex-wrap gap-2">
            {activity.options!.map((o, i) => (
              <label key={o} className={`${chip} flex cursor-pointer items-center gap-2`}>
                <input type="radio" name={activity.id} checked={option === i} onChange={() => setDraft(i)} />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {(activity.type === 'corregir' || activity.type === 'parrafo') && (
        <div>
          <label htmlFor={activity.id} className="mb-1 block text-sm font-bold">
            {activity.type === 'corregir' ? 'Corrige el texto aquí' : 'Escribe tu párrafo'}
          </label>
          <textarea
            id={activity.id}
            rows={activity.type === 'parrafo' ? 6 : 3}
            value={text}
            spellCheck={false}
            onChange={(e) => setDraft(e.target.value)}
            className="w-full rounded-2xl border-2 border-blue-200 bg-white p-3 text-base text-[#12316B]"
          />
          <p className="text-xs font-bold text-slate-500 hc-text-muted">
            {activity.type === 'parrafo'
              ? `${wordCount} de ${activity.minWords} palabras como mínimo. ${activity.promptGuide ?? ''} Tu docente debe revisar el contenido.`
              : activity.hintText}
          </p>
        </div>
      )}

      <button type="button" onClick={check} className="hc-btn-primary rounded-full bg-[#22A447] px-6 py-2.5 text-sm font-extrabold text-white">
        Revisar
      </button>

      {saved.feedbackItems.length > 0 && (
        <ul
          role="status"
          className={`hc-surface-soft space-y-1 rounded-2xl border px-4 py-3 text-sm font-bold ${
            saved.passed ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {saved.feedbackItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
};

export const WritingView: React.FC<{ onOpenReading: () => void }> = ({ onOpenReading }) => {
  const { currentLevel, reading, levelDone } = useApp();
  const [level, setLevel] = useState<LevelNumber>(currentLevel);

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">
        Laboratorio de Escritura
      </h1>
      <LevelTabs selected={level} onSelect={setLevel} />
      <p role="status" className="text-sm font-bold">
        {levelDone(level)
          ? level < 5
            ? `¡Nivel ${level} completado! Ya está abierto el siguiente.`
            : '¡Completaste el último nivel de la ruta!'
          : reading[level]?.passed
            ? 'Lectura aprobada. Termina las 2 actividades para completar el nivel.'
            : 'Para completar el nivel, aprueba su lectura y termina las 2 actividades.'}
      </p>
      {WRITING_ACTIVITIES.filter((a) => a.levelNumber === level).map((a) => (
        <Activity key={a.id} activity={a} />
      ))}
      <button type="button" onClick={onOpenReading} className="text-sm font-extrabold text-[#2563EB] underline">
        ← Ir a Lectura Interactiva
      </button>
    </div>
  );
};
