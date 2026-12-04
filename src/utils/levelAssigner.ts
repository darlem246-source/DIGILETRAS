import {
  DiagnosticAreaId,
  DiagnosticAreaScore,
  DiagnosticQuestion,
  DiagnosticResult,
  RouteLevelId,
  RouteLevelInfo,
  SkillKey,
} from '../types/digiletras';
import { DIAGNOSTIC_AREAS, DIAGNOSTIC_QUESTIONS } from '../data/diagnosticData';

// Regla clara de dominio: un área se considera dominada con 2 o más respuestas correctas (de 3).
// Se compara por cantidad de aciertos (>= 2), nunca por porcentaje redondeado.
export const MASTERY_MIN_CORRECT = 2;

export interface RouteLevelDefinition {
  id: RouteLevelId;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
  descriptionSimple: string;
  nextGoal: string;
  nextGoalSimple: string;
}

export const ROUTE_LEVELS: RouteLevelDefinition[] = [
  {
    id: 'fundamentos',
    number: 1,
    title: 'Fundamentos',
    description: 'Letras, sonidos y separación en sílabas para leer con firmeza.',
    descriptionSimple: 'Practicamos letras y sílabas paso a paso.',
    nextGoal: 'Fortalecer el reconocimiento de letras y sílabas',
    nextGoalSimple: 'Practicar letras y sílabas',
  },
  {
    id: 'lectura_basica',
    number: 2,
    title: 'Lectura básica',
    description: 'Palabras cotidianas, vocabulario nuevo y lectura fluida.',
    descriptionSimple: 'Aprendemos palabras nuevas y leemos más suelto.',
    nextGoal: 'Ampliar tu vocabulario y fluidez al leer',
    nextGoalSimple: 'Aprender palabras nuevas',
  },
  {
    id: 'comprension',
    number: 3,
    title: 'Comprensión',
    description: 'Ideas principales, detalles importantes e inferencias en textos.',
    descriptionSimple: 'Entendemos mejor lo que dicen los textos.',
    nextGoal: 'Mejorar tu comprensión lectora',
    nextGoalSimple: 'Entender mejor lo que lees',
  },
  {
    id: 'escritura',
    number: 4,
    title: 'Escritura',
    description: 'Ortografía, puntuación y oraciones claras con buenos conectores.',
    descriptionSimple: 'Escribimos oraciones claras con buena ortografía.',
    nextGoal: 'Reforzar tu ortografía y redacción de oraciones',
    nextGoalSimple: 'Mejorar tu escritura y ortografía',
  },
  {
    id: 'produccion_avanzada',
    number: 5,
    title: 'Producción avanzada',
    description: 'Redacción de párrafos completos, argumentación y estilo propio.',
    descriptionSimple: 'Creamos textos completos con nuestras propias ideas.',
    nextGoal: 'Crear textos completos con tu propia voz',
    nextGoalSimple: 'Escribir textos completos',
  },
];

export type DiagnosticAnswersMap = Record<string, number | string[]>;

// Evalúa si una pregunta individual fue respondida correctamente
export function isQuestionCorrect(
  question: DiagnosticQuestion,
  answer: number | string[] | undefined
): boolean {
  if (answer === undefined) return false;

  if (question.type === 'choice') {
    return typeof answer === 'number' && answer === question.correctOptionIndex;
  }

  if (question.type === 'order' && question.correctOrder) {
    if (!Array.isArray(answer) || answer.length !== question.correctOrder.length) {
      return false;
    }
    return question.correctOrder.every((token, idx) => answer[idx] === token);
  }

  return false;
}

// Regla de ubicación en la ruta: ubica al estudiante en el PRIMER nivel que necesite reforzar,
// sin importar su grado escolar (1ro, 2do o 3ro de secundaria).
export function assignRouteLevel(
  areaScores: Record<DiagnosticAreaId, DiagnosticAreaScore>
): RouteLevelDefinition {
  if (!areaScores.letras.mastered) {
    return ROUTE_LEVELS[0]; // Nivel 1: Fundamentos
  }
  if (!areaScores.vocabulario.mastered) {
    return ROUTE_LEVELS[1]; // Nivel 2: Lectura básica
  }
  if (!areaScores.comprension.mastered) {
    return ROUTE_LEVELS[2]; // Nivel 3: Comprensión
  }
  if (!areaScores.ortografia.mastered || !areaScores.redaccion.mastered) {
    return ROUTE_LEVELS[3]; // Nivel 4: Escritura
  }
  return ROUTE_LEVELS[4]; // Nivel 5: Producción avanzada
}

// Calcula todos los resultados del diagnóstico a partir de las respuestas del estudiante
export function evaluateDiagnostic(
  answers: DiagnosticAnswersMap,
  attemptNumber: number
): DiagnosticResult {
  const areaScores = {} as Record<DiagnosticAreaId, DiagnosticAreaScore>;

  for (const areaDef of DIAGNOSTIC_AREAS) {
    const areaQuestions = DIAGNOSTIC_QUESTIONS.filter((q) => q.area === areaDef.id);
    const correct = areaQuestions.filter((q) =>
      isQuestionCorrect(q, answers[q.id])
    ).length;
    const total = areaQuestions.length;
    const percentage = Math.round((correct / total) * 100);

    areaScores[areaDef.id] = {
      area: areaDef.id,
      label: areaDef.label,
      correct,
      total,
      percentage,
      mastered: correct >= MASTERY_MIN_CORRECT,
    };
  }

  // Habilidades mostradas en "Tu Perfil de Aprendizaje"
  const skillScores: Record<SkillKey, number> = {
    lectura: Math.round(
      (areaScores.letras.percentage + areaScores.vocabulario.percentage) / 2
    ),
    comprension: areaScores.comprension.percentage,
    escritura: areaScores.redaccion.percentage,
    ortografia: areaScores.ortografia.percentage,
  };

  // Puntaje general (promedio real de las 15 preguntas)
  const totalCorrect = Object.values(areaScores).reduce(
    (sum, item) => sum + item.correct,
    0
  );
  const overallScore = Math.round(
    (totalCorrect / DIAGNOSTIC_QUESTIONS.length) * 100
  );

  const assigned = assignRouteLevel(areaScores);

  return {
    id: `diag-${Date.now()}`,
    completedAt: new Date().toISOString(),
    attemptNumber,
    overallScore,
    routeLevel: assigned.id,
    routeLevelNumber: assigned.number,
    areaScores,
    skillScores,
    nextGoal: assigned.nextGoal,
    nextGoalSimple: assigned.nextGoalSimple,
  };
}

// Construye los 5 niveles de la ruta marcando completados, actual y bloqueados
export function buildRouteLevelsWithStatus(
  currentLevelNumber: 1 | 2 | 3 | 4 | 5 | null
): RouteLevelInfo[] {
  return ROUTE_LEVELS.map((lvl) => {
    let status: RouteLevelInfo['status'] = 'bloqueado';

    if (currentLevelNumber === null) {
      status = 'bloqueado';
    } else if (lvl.number < currentLevelNumber) {
      status = 'completado';
    } else if (lvl.number === currentLevelNumber) {
      status = 'actual';
    } else {
      status = 'bloqueado';
    }

    return {
      id: lvl.id,
      number: lvl.number,
      title: lvl.title,
      description: lvl.description,
      descriptionSimple: lvl.descriptionSimple,
      status,
    };
  });
}

// Mensaje positivo y sin etiquetas negativas según el porcentaje de un área
export function getPositiveAreaMessage(correct: number, total: number): string {
  if (correct === total) {
    return '¡Excelente dominio! Demostraste mucha seguridad en esta área.';
  }
  if (correct >= MASTERY_MIN_CORRECT) {
    return '¡Muy bien! Ya tienes una buena base y puedes seguir avanzando.';
  }
  if (correct === 1) {
    return '¡Buen comienzo! Con algo de práctica vas a fortalecer esta área rápido.';
  }
  return '¡Punto de partida listo! Esta área será parte de tu ruta para crecer paso a paso.';
}
