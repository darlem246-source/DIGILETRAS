import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Gamepad2,
  PenLine,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ActivitiesGridProps {
  onSelectActivity: (activityId: string) => void;
  onStartQuiz: () => void;
}

// Tarjetas principales de actividades: Lectura, Escritura, Desafíos y Quiz de Nivel
export const ActivitiesGrid: React.FC<ActivitiesGridProps> = ({
  onSelectActivity,
  onStartQuiz,
}) => {
  const { accessibility } = useApp();
  const simple = accessibility.simpleLanguage;

  const cards = [
    {
      id: 'lectura',
      title: 'Lectura Interactiva',
      description: simple
        ? 'Lee textos cortos, escúchalos y responde.'
        : 'Lee, escucha y responde preguntas.',
      buttonText: 'Comenzar',
      bgClass: 'bg-gradient-to-b from-[#E7F2FF] to-[#D6E9FF] border-blue-200/80',
      iconBg: 'bg-white text-[#2563EB]',
      btnClass: 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] shadow-blue-500/25',
      Icon: BookOpen,
    },
    {
      id: 'escritura',
      title: 'Laboratorio de Escritura',
      description: simple
        ? 'Ordena palabras y mejora tus escritos.'
        : 'Escribe, corrige y mejora tus textos.',
      buttonText: 'Comenzar',
      bgClass: 'bg-gradient-to-b from-[#E5F7EA] to-[#D4F0DC] border-emerald-200/80',
      iconBg: 'bg-white text-[#22A447]',
      btnClass: 'bg-gradient-to-r from-[#22A447] to-[#2DBE56] shadow-emerald-500/25',
      Icon: PenLine,
    },
    {
      id: 'desafios',
      title: 'Desafíos y Misiones',
      description: simple
        ? 'Cumple retos, suma puntos y gana premios.'
        : 'Cumple retos y gana insignias.',
      buttonText: 'Comenzar',
      bgClass: 'bg-gradient-to-b from-[#FFF0DF] to-[#FFE3C4] border-orange-200/80',
      iconBg: 'bg-white text-[#F58A1F]',
      btnClass: 'bg-gradient-to-r from-[#F58A1F] to-[#FB923C] shadow-orange-500/25',
      Icon: Gamepad2,
    },
    {
      id: 'quiz',
      title: 'Quiz de Nivel',
      description: simple
        ? 'Descubre cuál es tu nivel actual.'
        : 'Descubre tu nivel y refuerza tus habilidades.',
      buttonText: 'Realizar Quiz',
      bgClass: 'bg-gradient-to-b from-[#F1E9FF] to-[#E5D7FF] border-purple-200/80',
      iconBg: 'bg-white text-[#7A3EE8]',
      btnClass: 'bg-gradient-to-r from-[#7A3EE8] to-[#9333EA] shadow-purple-500/25',
      Icon: ClipboardCheck,
    },
  ];

  return (
    <section
      aria-labelledby="tus-actividades-titulo"
      className="hc-surface rounded-3xl border border-blue-100/80 bg-white p-5 sm:p-6 shadow-card"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 text-[#7A3EE8]">
          <Star className="h-5 w-5 fill-[#7A3EE8]" />
        </span>
        <h2
          id="tus-actividades-titulo"
          className="font-display text-lg sm:text-xl font-extrabold text-[#12316B] hc-text-primary"
        >
          Tus Actividades
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.Icon;
          return (
            <article
              key={card.id}
              className={`hc-surface-soft flex flex-col justify-between rounded-3xl border p-4 text-center transition hover:-translate-y-0.5 hover:shadow-md ${card.bgClass}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${card.iconBg}`}
                >
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-extrabold text-[#12316B] leading-snug">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-slate-600 hc-text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (card.id === 'quiz') {
                    onStartQuiz();
                  } else {
                    onSelectActivity(card.id);
                  }
                }}
                className={`hc-btn-primary mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-[0.98] ${card.btnClass}`}
              >
                <span>{card.buttonText}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
