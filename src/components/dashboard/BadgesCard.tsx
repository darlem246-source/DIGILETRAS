import React from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Star, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface BadgesCardProps {
  onViewAll: () => void;
}

// Tarjeta "Mis Insignias" con los 3 logros destacados del estudiante
export const BadgesCard: React.FC<BadgesCardProps> = ({ onViewAll }) => {
  const { badges } = useApp();

  const themeStyles = {
    yellow: {
      box: 'bg-[#FFF7E2] border-amber-200/80',
      icon: <Star className="h-8 w-8 fill-amber-400 text-amber-500" aria-hidden="true" />,
    },
    purple: {
      box: 'bg-[#F3EAFF] border-purple-200/80',
      icon: <BookOpen className="h-8 w-8 text-[#7A3EE8]" aria-hidden="true" />,
    },
    green: {
      box: 'bg-[#E5F7EB] border-emerald-200/80',
      icon: <ShieldCheck className="h-8 w-8 fill-[#22A447] text-white" aria-hidden="true" />,
    },
  };

  return (
    <section
      aria-labelledby="mis-insignias-titulo"
      className="hc-surface rounded-3xl border border-blue-100/80 bg-white p-5 shadow-card"
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <h2
            id="mis-insignias-titulo"
            className="font-display text-lg font-extrabold text-[#12316B] hc-text-primary"
          >
            Mis Insignias
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB] hover:underline"
        >
          <span>Ver todas</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {badges.map((badge) => {
          const style = themeStyles[badge.theme];
          return (
            <div
              key={badge.id}
              title={badge.description}
              className={`hc-surface-soft flex flex-col items-center justify-center rounded-2xl border p-2.5 text-center ${style.box} ${
                badge.earned ? '' : 'grayscale'
              }`}
            >
              <div className="mb-1.5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 shadow-xs">
                {style.icon}
              </div>
              <span className="text-[11px] font-extrabold leading-tight text-[#12316B]">
                {badge.title}
              </span>
              <span className="mt-0.5 text-[10px] font-bold text-slate-600">
                {badge.earned ? 'Ganada' : 'Por ganar'}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
