import React from 'react';
import { useApp } from '../../context/AppContext';
import { SAMPLE_STUDENTS, SampleStudent } from '../../data/sampleStudents';
import { WRITING_ACTIVITIES } from '../../data/writingData';
import { SkillKey } from '../../types/digiletras';

const card = 'hc-surface rounded-3xl border border-blue-100 bg-white p-5 sm:p-6 shadow-card';

const SKILLS: [SkillKey, string][] = [
  ['lectura', 'Lectura'],
  ['comprension', 'Comprensión'],
  ['escritura', 'Escritura'],
  ['ortografia', 'Ortografía'],
];

// Una habilidad requiere refuerzo con menos de 2 de 3 respuestas (por debajo de 60%)
const needs = (s: SampleStudent) =>
  s.skills ? SKILLS.filter(([key]) => s.skills![key] < 60).map(([, label]) => label) : [];

export const TeacherView: React.FC = () => {
  const { student, reading, writing } = useApp();

  const current: SampleStudent = {
    name: `${student.name} (este equipo)`,
    grade: student.grade,
    routeLevel: student.routeLevelNumber,
    readings: Object.values(reading).filter((r) => r?.passed).length,
    writings: WRITING_ACTIVITIES.filter((a) => writing[a.id]?.completed).length,
    skills: student.skills,
  };
  const all = [current, ...SAMPLE_STUDENTS];
  const evaluated = all.filter((s) => s.skills);
  const paragraphs = WRITING_ACTIVITIES.filter(
    (a) => a.type === 'parrafo' && typeof writing[a.id]?.draft === 'string' && writing[a.id]?.draft
  );

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">Panel del Docente</h1>
      <p role="note" className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">
        Versión de demostración: los estudiantes marcados como “ejemplo” son ficticios. Todavía no hay
        inicio de sesión ni conexión entre equipos.
      </p>

      <section className={card}>
        <h2 className="font-display text-lg font-extrabold">Habilidades por reforzar en el grupo</h2>
        <ul className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
          {SKILLS.map(([key, label]) => (
            <li key={key} className="hc-surface-soft rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-2xl font-black">
                {evaluated.filter((s) => s.skills![key] < 60).length} de {evaluated.length}
              </p>
              <p className="text-xs font-bold">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="mb-3 text-left font-display text-lg font-extrabold">Avance por estudiante</caption>
          <thead>
            <tr className="border-b">
              {['Estudiante', 'Grado', 'Nivel de ruta', 'Lecturas', 'Escritura', 'Necesita reforzar'].map((h) => (
                <th key={h} scope="col" className="py-2 pr-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="font-semibold">
            {all.map((s) => (
              <tr key={s.name} className="border-b last:border-0">
                <th scope="row" className="py-2 pr-3">{s.name}</th>
                <td className="py-2 pr-3">{s.grade}</td>
                <td className="py-2 pr-3">{s.routeLevel ?? 'Sin diagnóstico'}</td>
                <td className="py-2 pr-3">{s.readings} de 5</td>
                <td className="py-2 pr-3">{s.writings} de 10</td>
                <td className="py-2">{!s.skills ? 'Sin diagnóstico' : needs(s).join(', ') || 'Ninguna'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={card}>
        <h2 className="font-display text-lg font-extrabold">Párrafos de {student.name} para revisar</h2>
        {paragraphs.length === 0 ? (
          <p className="mt-2 text-sm font-semibold">Todavía no ha escrito párrafos.</p>
        ) : (
          paragraphs.map((a) => (
            <article key={a.id} className="mt-3">
              <h3 className="text-sm font-extrabold">{a.title}</h3>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm">{writing[a.id].draft as string}</p>
            </article>
          ))
        )}
      </section>
    </div>
  );
};
