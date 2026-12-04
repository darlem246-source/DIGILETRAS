// Estudiantes FICTICIOS para demostrar el Panel del Docente. No son datos reales.
export interface SampleStudent {
  name: string;
  grade: string;
  routeLevel: number | null;
  readings: number;
  writings: number;
  skills: { lectura: number; comprension: number; escritura: number; ortografia: number } | null;
}

export const SAMPLE_STUDENTS: SampleStudent[] = [
  { name: 'Ana (ejemplo)', grade: '1ro de Secundaria', routeLevel: 3, readings: 2, writings: 4, skills: { lectura: 83, comprension: 33, escritura: 67, ortografia: 67 } },
  { name: 'Luis (ejemplo)', grade: '2do de Secundaria', routeLevel: 4, readings: 3, writings: 6, skills: { lectura: 100, comprension: 67, escritura: 33, ortografia: 33 } },
  { name: 'Carla (ejemplo)', grade: '3ro de Secundaria', routeLevel: 1, readings: 0, writings: 1, skills: { lectura: 33, comprension: 33, escritura: 33, ortografia: 67 } },
];
