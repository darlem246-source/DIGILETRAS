import { ReadingLevelProgress, WritingActivityProgress } from '../types/digiletras';
import { WRITING_ACTIVITIES } from '../data/writingData';

export type LevelNumber = 1 | 2 | 3 | 4 | 5;
export type ReadingProgressMap = Partial<Record<LevelNumber, ReadingLevelProgress>>;
export type WritingProgressMap = Record<string, WritingActivityProgress>;

// Un nivel se completa con la lectura aprobada (2 de 3) y sus 2 actividades de escritura
export function isLevelComplete(
  level: LevelNumber,
  reading: ReadingProgressMap,
  writing: WritingProgressMap
): boolean {
  return (
    !!reading[level]?.passed &&
    WRITING_ACTIVITIES.filter((a) => a.levelNumber === level).every(
      (a) => writing[a.id]?.completed
    )
  );
}

// Parte del nivel del diagnóstico (o 1) y avanza mientras el nivel actual esté completo
export function getCurrentLevel(
  startLevel: LevelNumber | null,
  reading: ReadingProgressMap,
  writing: WritingProgressMap
): LevelNumber {
  let level: LevelNumber = startLevel ?? 1;
  while (level < 5 && isLevelComplete(level, reading, writing)) {
    level = (level + 1) as LevelNumber;
  }
  return level;
}
