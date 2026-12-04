import React from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getPoints } from '../../utils/missions';
import { NavSection } from '../../types/digiletras';

const card = 'hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-6 shadow-card';

export const MissionsView: React.FC<{ onGo: (s: NavSection) => void }> = ({ onGo }) => {
  const { missions, badges } = useApp();

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">
        Misiones e Insignias
      </h1>
      <p className="text-lg font-extrabold">Tus puntos: {getPoints(missions)}</p>

      <section className={card} aria-label="Insignias">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {badges.map((b) => (
            <li key={b.id} className="hc-surface-soft rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              {b.earned ? (
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#22A447]" aria-hidden="true" />
              ) : (
                <Lock className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
              )}
              <p className="mt-2 font-extrabold">{b.title}</p>
              <p className="text-xs font-semibold">{b.description}</p>
              <p className="mt-1 text-xs font-extrabold">{b.earned ? 'Ganada' : 'Por ganar'}</p>
            </li>
          ))}
        </ul>
      </section>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {missions.map((m) => (
          <li key={m.id} className={card}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display font-extrabold">{m.title}</h2>
              <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                {m.points} puntos
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold">{m.description}</p>
            <div
              className="hc-progress-track mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label={m.title}
              aria-valuenow={m.current}
              aria-valuemin={0}
              aria-valuemax={m.target}
            >
              <div className="h-full bg-[#22A447]" style={{ width: `${(m.current / m.target) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs font-bold">
              {m.done ? '✓ Misión completada' : `${m.current} de ${m.target}`}
            </p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => onGo('lectura')} className="hc-btn-primary rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-extrabold text-white">
          Ir a Lectura
        </button>
        <button type="button" onClick={() => onGo('escritura')} className="hc-btn-primary rounded-full bg-[#22A447] px-5 py-2.5 text-sm font-extrabold text-white">
          Ir a Escritura
        </button>
      </div>
    </div>
  );
};
