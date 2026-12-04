// Tipos principales de la plataforma educativa DIGILETRAS

export type NavSection =
  | 'inicio'
  | 'perfil'
  | 'lectura'
  | 'escritura'
  | 'misiones'
  | 'progreso'
  | 'configuracion'
  | 'diagnostico'
  | 'docente';

export type SkillKey = 'lectura' | 'comprension' | 'escritura' | 'ortografia';

export type DiagnosticAreaId =
  | 'letras'
  | 'vocabulario'
  | 'comprension'
  | 'ortografia'
  | 'redaccion';

export type RouteLevelId =
  | 'fundamentos'
  | 'lectura_basica'
  | 'comprension'
  | 'escritura'
  | 'produccion_avanzada';

export type RouteLevelStatus = 'completado' | 'actual' | 'bloqueado';

export type TextSizeOption = 'normal' | 'grande' | 'extra';

export interface AccessibilitySettings {
  enabled: boolean;
  textSize: TextSizeOption;
  highContrast: boolean;
  audioEnabled: boolean;
  speechRate: number;
  simpleLanguage: boolean;
}

export type DiagnosticDifficulty = 'facil' | 'media' | 'dificil';

export interface DiagnosticQuestion {
  id: string;
  area: DiagnosticAreaId;
  areaLabel: string;
  difficulty: DiagnosticDifficulty;
  type: 'choice' | 'order';
  readingText?: string;
  prompt: string;
  promptSimple: string;
  options?: string[];
  correctOptionIndex?: number;
  orderTokens?: string[];
  correctOrder?: string[];
}

export interface DiagnosticAreaScore {
  area: DiagnosticAreaId;
  label: string;
  correct: number;
  total: number;
  percentage: number;
  mastered: boolean;
}

export interface RouteLevelInfo {
  id: RouteLevelId;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
  descriptionSimple: string;
  status: RouteLevelStatus;
}

export interface DiagnosticResult {
  id: string;
  completedAt: string;
  attemptNumber: number;
  overallScore: number;
  routeLevel: RouteLevelId;
  routeLevelNumber: 1 | 2 | 3 | 4 | 5;
  areaScores: Record<DiagnosticAreaId, DiagnosticAreaScore>;
  skillScores: Record<SkillKey, number>;
  nextGoal: string;
  nextGoalSimple: string;
}

export interface DiagnosticHistoryPoint {
  attemptLabel: string;
  score: number;
  routeLevelNumber: number;
  completedAt: string;
}

// Tipos de Fase 3: Lectura Interactiva
export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface ReadingQuestion {
  id: string;
  prompt: string;
  promptSimple: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface ReadingLesson {
  levelId: RouteLevelId;
  levelNumber: 1 | 2 | 3 | 4 | 5;
  levelTitle: string;
  title: string;
  sentences: string[];
  glossary: GlossaryTerm[];
  questions: ReadingQuestion[];
}

export interface ReadingLevelProgress {
  selectedAnswers: Record<string, number>;
  checked: boolean;
  correctCount: number;
  passed: boolean; // >= 2 de 3 correctas
}

// Tipos de Fase 3: Laboratorio de Escritura
export type WritingActivityType = 'ordenar' | 'completar' | 'corregir' | 'parrafo';

export interface WritingActivity {
  id: string;
  levelId: RouteLevelId;
  levelNumber: 1 | 2 | 3 | 4 | 5;
  orderIndex: 1 | 2;
  type: WritingActivityType;
  title: string;
  instruction: string;
  instructionSimple: string;
  // Para ordenar palabras
  tokens?: string[];
  acceptedOrders?: string[][];
  // Para completar oraciones
  sentenceBefore?: string;
  sentenceAfter?: string;
  options?: string[];
  correctOptionIndex?: number;
  // Para corregir errores
  originalText?: string;
  correctionRuleSetId?: 'n3' | 'n4' | 'n5';
  hintText?: string;
  // Para redactar párrafos
  minWords?: number;
  promptGuide?: string;
}

export interface WritingActivityProgress {
  draft: string | string[] | number | null;
  completed: boolean;
  feedbackItems: string[];
  passed: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  school: string;
  overallScore: number | null;
  routeLevel: RouteLevelId | null;
  routeLevelNumber: 1 | 2 | 3 | 4 | 5 | null;
  points: number;
  streakDays: number;
  skills: Record<SkillKey, number> | null;
  nextGoal: string;
  nextGoalSimple: string;
  diagnosticHistory: DiagnosticHistoryPoint[];
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  theme: 'yellow' | 'purple' | 'green';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}
