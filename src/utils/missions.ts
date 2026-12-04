import { BadgeItem } from '../types/digiletras';
import { WRITING_ACTIVITIES } from '../data/writingData';
import { ReadingProgressMap, WritingProgressMap } from './routeProgress';

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  current: number;
  target: number;
  done: boolean;
}

// Misiones, puntos e insignias se calculan SOLO a partir del avance real guardado
export function getMissions(
  hasDiagnostic: boolean,
  reading: ReadingProgressMap,
  writing: WritingProgressMap
): Mission[] {
  const readings = Object.values(reading).filter((r) => r?.passed).length;
  const done = WRITING_ACTIVITIES.filter((a) => writing[a.id]?.completed);
  const paragraphs = done.filter((a) => a.type === 'parrafo').length;
  const corrections = done.filter((a) => a.type === 'corregir').length;

  const make = (
    id: string,
    title: string,
    description: string,
    points: number,
    value: number,
    target: number
  ): Mission => ({
    id,
    title,
    description,
    points,
    target,
    current: Math.min(value, target),
    done: value >= target,
  });

  return [
    make('diagnostico', 'Conoce tu punto de partida', 'Completa el diagnóstico inicial.', 50, hasDiagnostic ? 1 : 0, 1),
    make('primera-lectura', 'Primera lectura', 'Aprueba una lectura (2 de 3 respuestas).', 50, readings, 1),
    make('primer-escrito', 'Manos a escribir', 'Termina una actividad de escritura.', 50, done.length, 1),
    make('lector', 'Lector constante', 'Aprueba 3 lecturas.', 100, readings, 3),
    make('corrector', 'Ojo de editor', 'Termina 2 actividades de corregir errores.', 100, corrections, 2),
    make('autor', 'Tu propia voz', 'Termina un párrafo que cumpla las reglas.', 100, paragraphs, 1),
    make('escritor', 'Escritura completa', 'Termina las 10 actividades de escritura.', 200, done.length, WRITING_ACTIVITIES.length),
  ];
}

export function getPoints(missions: Mission[]): number {
  return missions.filter((m) => m.done).reduce((sum, m) => sum + m.points, 0);
}

export function getBadges(missions: Mission[]): BadgeItem[] {
  const earned = (id: string) => !!missions.find((m) => m.id === id)?.done;
  return [
    { id: 'lector-destacado', title: 'Lector Destacado', description: 'Aprueba 3 lecturas.', earned: earned('lector'), theme: 'yellow' },
    { id: 'escritor-creativo', title: 'Escritor Creativo', description: 'Termina un párrafo.', earned: earned('autor'), theme: 'purple' },
    { id: 'maestro-textos', title: 'Maestro de Textos', description: 'Termina las 10 actividades de escritura.', earned: earned('escritor'), theme: 'green' },
  ];
}
