import React from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ROUTE_LEVELS } from '../../utils/levelAssigner';
import { LevelNumber } from '../../utils/routeProgress';

// Selector de niveles compartido por Lectura y Escritura
export const LevelTabs: React.FC<{
  selected: LevelNumber;
  onSelect: (level: LevelNumber) => void;
}> = ({ selected, onSelect }) => {
  const { currentLevel, levelDone } = useApp();

  return (
    <nav aria-label="Niveles de la ruta" className="flex flex-wrap gap-2">
      {ROUTE_LEVELS.map((lvl) => {
        const locked = lvl.number > currentLevel;
        const done = levelDone(lvl.number);
        const active = lvl.number === selected;
        return (
          <button
            key={lvl.id}
            type="button"
            disabled={locked}
            aria-current={active ? 'step' : undefined}
            onClick={() => onSelect(lvl.number)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-extrabold transition ${
              active
                ? 'hc-btn-primary border-[#2563EB] bg-[#2563EB] text-white'
                : locked
                  ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500'
                  : 'border-blue-200 bg-white text-[#12316B] hover:bg-blue-50'
            }`}
          >
            {locked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            {done && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>
              Nivel {lvl.number}: {lvl.title}
            </span>
            <span className="sr-only">
              {locked ? ' (bloqueado)' : done ? ' (completado)' : ''}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
