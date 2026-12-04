import React from 'react';
import { useApp } from '../../context/AppContext';
import { WRITING_ACTIVITIES } from '../../data/writingData';
import { ROUTE_LEVELS } from '../../utils/levelAssigner';
import { ProgressChartCard } from '../dashboard/ProgressChartCard';

const card = 'hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-6 shadow-card';

export const ProgressView: React.FC<{ onOpenTeacher: () => void }> = ({ onOpenTeacher }) => {
  const { reading, writing, levelDone, student } = useApp();

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">Tu Progreso</h1>
      <ProgressChartCard />

      <section className={`${card} overflow-x-auto`}>
        <table className="w-full text-left text-sm">
          <caption className="mb-3 text-left font-display text-lg font-extrabold">Avance por nivel</caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="py-2 pr-3">Nivel</th>
              <th scope="col" className="py-2 pr-3">Lectura</th>
              <th scope="col" className="py-2 pr-3">Escritura</th>
              <th scope="col" className="py-2">Estado</th>
            </tr>
          </thead>
          <tbody className="font-semibold">
            {ROUTE_LEVELS.map((lvl) => {
              const done = WRITING_ACTIVITIES.filter(
                (a) => a.levelNumber === lvl.number && writing[a.id]?.completed
              ).length;
              const skipped = (student.routeLevelNumber ?? 1) > lvl.number;
              return (
                <tr key={lvl.id} className="border-b last:border-0">
                  <th scope="row" className="py-2 pr-3">{lvl.number}. {lvl.title}</th>
                  <td className="py-2 pr-3">{reading[lvl.number]?.passed ? 'Aprobada' : 'Pendiente'}</td>
                  <td className="py-2 pr-3">{done} de 2</td>
                  <td className="py-2">
                    {levelDone(lvl.number) ? 'Completado' : skipped ? 'Superado en diagnóstico' : 'Por completar'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <button type="button" onClick={onOpenTeacher} className="text-sm font-extrabold text-[#7A3EE8] underline">
        Abrir Panel del Docente →
      </button>
    </div>
  );
};
