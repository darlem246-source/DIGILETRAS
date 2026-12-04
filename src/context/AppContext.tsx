import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AccessibilitySettings,
  BadgeItem,
  DiagnosticResult,
  NavSection,
  NotificationItem,
  StudentProfile,
  ReadingLevelProgress,
  WritingActivityProgress,
} from '../types/digiletras';
import {
  getCurrentLevel,
  isLevelComplete,
  LevelNumber,
  ReadingProgressMap,
  WritingProgressMap,
} from '../utils/routeProgress';
import { getBadges, getMissions, getPoints, Mission } from '../utils/missions';
import { useSpeech } from '../hooks/useSpeech';
import { DiagnosticAnswersMap, evaluateDiagnostic, ROUTE_LEVELS } from '../utils/levelAssigner';

const STORAGE_KEY = 'digiletras_estado_v2';

// Estado inicial sin diagnóstico realizado (sin porcentajes inventados)
const DEFAULT_STUDENT: StudentProfile = {
  id: 'est-juan-2do',
  name: 'Juan',
  grade: '2do de Secundaria',
  school: 'Politécnico Ciudad del Conocimiento',
  overallScore: null,
  routeLevel: null,
  routeLevelNumber: null,
  points: 0,
  streakDays: 0,
  skills: null,
  nextGoal: 'Realiza tu diagnóstico inicial para conocer tu ruta',
  nextGoalSimple: 'Haz el quiz inicial para empezar tu ruta',
  diagnosticHistory: [],
};

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  enabled: true,
  textSize: 'normal',
  highContrast: false,
  audioEnabled: true,
  speechRate: 1,
  simpleLanguage: false,
};

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '¡Diagnóstico inicial listo!',
    message: 'Toca "Realizar Quiz" para descubrir tu Nivel de ruta en DIGILETRAS.',
    time: 'Ahora',
    unread: true,
  },
];

interface PersistedState {
  student: StudentProfile;
  latestDiagnostic: DiagnosticResult | null;
  accessibility: AccessibilitySettings;
  notifications: NotificationItem[];
  reading?: ReadingProgressMap;
  writing?: WritingProgressMap;
}

interface AppContextValue {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  student: StudentProfile;
  latestDiagnostic: DiagnosticResult | null;
  saveDiagnosticResult: (answers: DiagnosticAnswersMap) => DiagnosticResult;
  clearDiagnosticData: () => void;
  accessibility: AccessibilitySettings;
  updateAccessibility: (partial: Partial<AccessibilitySettings>) => void;
  badges: BadgeItem[];
  missions: Mission[];
  notifications: NotificationItem[];
  markNotificationsRead: () => void;
  speak: (text: string) => void;
  stopSpeech: () => void;
  isSpeaking: boolean;
  speechSupported: boolean;
  announcement: string;
  announce: (msg: string) => void;
  reading: ReadingProgressMap;
  writing: WritingProgressMap;
  saveReading: (level: LevelNumber, progress: ReadingLevelProgress) => void;
  saveWriting: (id: string, progress: WritingActivityProgress) => void;
  currentLevel: LevelNumber;
  levelDone: (level: LevelNumber) => boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        student: DEFAULT_STUDENT,
        latestDiagnostic: null,
        accessibility: DEFAULT_ACCESSIBILITY,
        notifications: DEFAULT_NOTIFICATIONS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      student: { ...DEFAULT_STUDENT, ...(parsed.student || {}) },
      latestDiagnostic: parsed.latestDiagnostic ?? null,
      accessibility: { ...DEFAULT_ACCESSIBILITY, ...(parsed.accessibility || {}) },
      notifications: (parsed.notifications || DEFAULT_NOTIFICATIONS).filter(
        (n) => n.id !== 'notif-2' // aviso de ejemplo de versiones anteriores
      ),
      reading: parsed.reading ?? {},
      writing: parsed.writing ?? {},
    };
  } catch {
    return {
      student: DEFAULT_STUDENT,
      latestDiagnostic: null,
      accessibility: DEFAULT_ACCESSIBILITY,
      notifications: DEFAULT_NOTIFICATIONS,
    };
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initial] = useState(loadInitialState);
  const [activeSection, setActiveSection] = useState<NavSection>('inicio');
  const [student, setStudent] = useState<StudentProfile>(initial.student);
  const [latestDiagnostic, setLatestDiagnostic] = useState<DiagnosticResult | null>(
    initial.latestDiagnostic
  );
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(
    initial.accessibility
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initial.notifications
  );
  const [announcement, setAnnouncement] = useState('');
  const [reading, setReading] = useState<ReadingProgressMap>(initial.reading ?? {});
  const [writing, setWriting] = useState<WritingProgressMap>(initial.writing ?? {});

  // Nivel actual: el del diagnóstico más lo avanzado en lectura y escritura
  const currentLevel = getCurrentLevel(student.routeLevelNumber, reading, writing);
  const levelDone = (level: LevelNumber) => isLevelComplete(level, reading, writing);
  const levelDef = ROUTE_LEVELS[currentLevel - 1];
  const missions = getMissions(latestDiagnostic !== null, reading, writing);
  const visibleStudent: StudentProfile =
    student.routeLevelNumber === null
      ? student
      : {
          ...student,
          routeLevelNumber: currentLevel,
          routeLevel: levelDef.id,
          nextGoal: levelDef.nextGoal,
          nextGoalSimple: levelDef.nextGoalSimple,
        };

  const { speak, stop: stopSpeech, isSpeaking, supported: speechSupported } = useSpeech({
    enabled: accessibility.enabled && accessibility.audioEnabled,
    rate: accessibility.speechRate,
  });

  // Guardar estado en localStorage cada vez que cambia
  useEffect(() => {
    try {
      const payload: PersistedState = {
        student,
        latestDiagnostic,
        accessibility,
        notifications,
        reading,
        writing,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [student, latestDiagnostic, accessibility, notifications, reading, writing]);

  // Aplicar tamaño de texto y alto contraste en el documento HTML
  useEffect(() => {
    const root = document.documentElement;
    const active = accessibility.enabled;

    const fontMap = {
      normal: '16px',
      grande: '18px',
      extra: '20px',
    };

    root.style.setProperty(
      '--app-font-scale',
      active ? fontMap[accessibility.textSize] : '16px'
    );

    if (active && accessibility.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [accessibility]);

  const announce = (msg: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(msg), 50);
  };

  const saveDiagnosticResult = (answers: DiagnosticAnswersMap): DiagnosticResult => {
    const nextAttempt = student.diagnosticHistory.length + 1;
    const result = evaluateDiagnostic(answers, nextAttempt);

    setLatestDiagnostic(result);
    setStudent((prev) => ({
      ...prev,
      overallScore: result.overallScore,
      routeLevel: result.routeLevel,
      routeLevelNumber: result.routeLevelNumber,
      skills: result.skillScores,
      nextGoal: result.nextGoal,
      nextGoalSimple: result.nextGoalSimple,
      diagnosticHistory: [
        ...prev.diagnosticHistory,
        {
          attemptLabel: `Intento ${nextAttempt}`,
          score: result.overallScore,
          routeLevelNumber: result.routeLevelNumber,
          completedAt: result.completedAt,
        },
      ],
    }));

    announce(
      `Diagnóstico completado. Puntaje general: ${result.overallScore} por ciento. Nivel de ruta asignado: Nivel ${result.routeLevelNumber}.`
    );

    return result;
  };

  const clearDiagnosticData = () => {
    setLatestDiagnostic(null);
    setReading({});
    setWriting({});
    setStudent((prev) => ({
      ...prev,
      overallScore: null,
      routeLevel: null,
      routeLevelNumber: null,
      skills: null,
      nextGoal: DEFAULT_STUDENT.nextGoal,
      nextGoalSimple: DEFAULT_STUDENT.nextGoalSimple,
      diagnosticHistory: [],
    }));
    announce('Los datos de diagnóstico, lectura y escritura han sido borrados.');
  };

  const updateAccessibility = (partial: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => ({ ...prev, ...partial }));
  };

  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    announce('Todas las notificaciones fueron marcadas como leídas.');
  };

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        student: { ...visibleStudent, points: getPoints(missions), streakDays: 0 },
        missions,
        reading,
        writing,
        saveReading: (level, progress) =>
          setReading((prev) => ({ ...prev, [level]: progress })),
        saveWriting: (id, progress) =>
          setWriting((prev) => ({ ...prev, [id]: progress })),
        currentLevel,
        levelDone,
        latestDiagnostic,
        saveDiagnosticResult,
        clearDiagnosticData,
        accessibility,
        updateAccessibility,
        badges: getBadges(missions),
        notifications,
        markNotificationsRead,
        speak,
        stopSpeech,
        isSpeaking,
        speechSupported,
        announcement,
        announce,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return ctx;
}
