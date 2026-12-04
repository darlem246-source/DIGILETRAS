import { WritingActivity } from '../types/digiletras';

export interface WritingCheckResult {
  passed: boolean;
  feedbackItems: string[];
  disclaimer?: string;
}

// Palabras funcionales (artículos, preposiciones, conectores y auxiliares comunes)
// que NO se cuentan al detectar repetición excesiva en párrafos.
const STOP_WORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo', 'al', 'del',
  'a', 'ante', 'bajo', 'con', 'contra', 'de', 'desde', 'durante', 'en', 'entre',
  'hacia', 'hasta', 'mediante', 'para', 'por', 'segun', 'según', 'sin', 'sobre', 'tras',
  'y', 'e', 'o', 'u', 'ni', 'que', 'pero', 'sino', 'aunque', 'porque', 'pues',
  'como', 'cuando', 'donde', 'mientras', 'si', 'mas', 'más', 'muy', 'tambien', 'también',
  'ademas', 'además', 'embargo', 'eso', 'es', 'son', 'ser', 'estar', 'esta', 'está',
  'estan', 'están', 'era', 'fue', 'ha', 'han', 'hay', 'me', 'te', 'se', 'nos',
  'le', 'les', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'este', 'esta', 'estos',
  'estas', 'ese', 'esa', 'esos', 'esas', 'yo', 'tu', 'tú', 'ella', 'ellas', 'ellos',
  'nosotros', 'nosotras', 'qué', 'cual', 'cuál', 'ya', 'no', 'sí',
]);

export function normalizeSpaces(text: string): string {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ');
}

// Valida ordenar palabras aceptando todos los órdenes válidos (sin distinguir mayúscula inicial)
export function checkOrderActivity(
  activity: WritingActivity,
  selectedTokens: string[]
): WritingCheckResult {
  const expectedLength = activity.tokens?.length ?? 0;
  if (selectedTokens.length < expectedLength) {
    return {
      passed: false,
      feedbackItems: [
        `Te falta colocar ${expectedLength - selectedTokens.length} ficha(s) para completar la oración.`,
      ],
    };
  }

  const candidate = normalizeSpaces(selectedTokens.join(' ')).toLowerCase();
  const validSentences = (activity.acceptedOrders ?? []).map((seq) =>
    normalizeSpaces(seq.join(' ')).toLowerCase()
  );

  if (validSentences.includes(candidate)) {
    return {
      passed: true,
      feedbackItems: ['¡Excelente! Tu oración tiene un orden claro y natural.'],
    };
  }

  return {
    passed: false,
    feedbackItems: [
      'Ese orden todavía suena confuso. Lee las fichas juntas en voz alta e inténtalo de nuevo.',
    ],
  };
}

// Valida completar oraciones con opciones
export function checkCompleteActivity(
  activity: WritingActivity,
  selectedOptionIndex: number | null
): WritingCheckResult {
  if (selectedOptionIndex === null) {
    return {
      passed: false,
      feedbackItems: ['Elige una de las opciones antes de revisar tu respuesta.'],
    };
  }

  if (selectedOptionIndex === activity.correctOptionIndex) {
    return {
      passed: true,
      feedbackItems: ['¡Muy bien! Elegiste la palabra adecuada para la oración.'],
    };
  }

  return {
    passed: false,
    feedbackItems: [
      'Esa opción no encaja bien con el sentido de la oración. Lee la frase completa e intenta otra vez.',
    ],
  };
}

// Valida corrección de errores ignorando espacios sobrantes y dando pistas específicas
export function checkCorrectionActivity(
  activity: WritingActivity,
  rawText: string
): WritingCheckResult {
  const text = normalizeSpaces(rawText);
  if (!text) {
    return {
      passed: false,
      feedbackItems: ['Escribe tu corrección en el cuadro antes de comprobarla.'],
    };
  }

  const issues: string[] = [];

  // Reglas comunes: mayúscula inicial y punto final
  if (!/^[A-ZÁÉÍÓÚÑ]/.test(text)) {
    issues.push('La oración debe comenzar con letra mayúscula.');
  }
  if (!/[.!?]$/.test(text)) {
    issues.push('Falta el signo de puntuación final (por ejemplo, un punto).');
  }

  const lower = text.toLowerCase();

  if (activity.correctionRuleSetId === 'n3') {
    // "el sábado bamos a leer en grupo" -> "El sábado vamos a leer en grupo."
    if (/\bbamos\b/i.test(text)) {
      issues.push('Revisa la palabra "bamos": se escribe con "v" ("vamos").');
    } else if (!/\bvamos\b/i.test(text)) {
      issues.push('Mantén la palabra "vamos" escrita correctamente con "v".');
    }
    if (/\bsabado\b/i.test(text)) {
      issues.push('La palabra "sábado" lleva tilde en la primera "a".');
    }
    if (!/el sábado vamos a leer en grupo/i.test(lower.replace(/[.!?]+$/, ''))) {
      issues.push('Conserva todas las palabras de la oración original al corregirla.');
    }
  }

  if (activity.correctionRuleSetId === 'n4') {
    // "mi amiga carla llevó lápices cuadernos y un libro de poesía"
    if (!/\bCarla\b/.test(text)) {
      issues.push('El nombre propio "Carla" debe comenzar con mayúscula.');
    }
    if (/\blapices\b/i.test(text)) {
      issues.push('Recuerda la tilde en "lápices".');
    }
    if (/\bllevo\b/i.test(text)) {
      issues.push('Recuerda la tilde en "llevó".');
    }
    if (/\bpoesia\b/i.test(text)) {
      issues.push('Recuerda la tilde en "poesía".');
    }
    if (!/lápices\s*,\s*cuadernos/i.test(text)) {
      issues.push('Coloca una coma para separar "lápices" y "cuadernos".');
    }
    const core = lower.replace(/[.,!?]/g, '').replace(/\s+/g, ' ');
    if (core !== 'mi amiga carla llevó lápices cuadernos y un libro de poesía') {
      issues.push('Asegúrate de conservar completas las palabras de la oración.');
    }
  }

  if (activity.correctionRuleSetId === 'n5') {
    // "en santo domingo llovió temprano sin embargo la feria del libro siguió con mucha alegría"
    // Acepta "feria del libro" y "Feria del Libro"
    if (!/\bSanto Domingo\b/.test(text)) {
      issues.push('Los nombres propios "Santo Domingo" deben ir con mayúscula inicial.');
    }
    if (/\bllovio\b/i.test(text)) {
      issues.push('La palabra "llovió" lleva tilde.');
    }
    if (/\bsiguio\b/i.test(text)) {
      issues.push('La palabra "siguió" lleva tilde.');
    }
    if (/\balegria\b/i.test(text)) {
      issues.push('La palabra "alegría" lleva tilde.');
    }
    // Acepta "; sin embargo," o ". Sin embargo," (después de punto va mayúscula)
    const hasConnectorPunctuation =
      /temprano\s*;\s*sin embargo\s*,/.test(text) ||
      /temprano\s*\.\s*Sin embargo\s*,/.test(text);
    if (!hasConnectorPunctuation) {
      issues.push(
        'Coloca puntuación antes de "sin embargo" (como ";" o ".") y una coma después: "sin embargo,".'
      );
    }
    if (!/(feria del libro|Feria del Libro)/.test(text)) {
      issues.push(
        'Conserva la expresión "feria del libro" (o "Feria del Libro") dentro de la oración.'
      );
    }
    const core = lower.replace(/[;.,!?]/g, '').replace(/\s+/g, ' ');
    if (
      core !==
      'en santo domingo llovió temprano sin embargo la feria del libro siguió con mucha alegría'
    ) {
      issues.push('Verifica no haber borrado ni cambiado palabras del borrador original.');
    }
  }

  if (issues.length === 0) {
    return {
      passed: true,
      feedbackItems: ['¡Excelente corrección! Aplicaste correctamente las reglas de escritura.'],
    };
  }

  return {
    passed: false,
    feedbackItems: issues,
  };
}

// Revisa párrafos aplicando únicamente las 4 reglas solicitadas:
// mayúscula inicial, punto final, cantidad mínima de palabras y repetición excesiva (> 3 veces en palabras importantes).
export function checkParagraphActivity(
  activity: WritingActivity,
  rawText: string
): WritingCheckResult {
  const text = normalizeSpaces(rawText);
  const minWords = activity.minWords ?? 20;

  if (!text) {
    return {
      passed: false,
      feedbackItems: ['Escribe tu párrafo en el área de texto para poder revisarlo.'],
      disclaimer:
        'Nota: esta revisión revisa reglas básicas de forma. Tu docente debe revisar el contenido de tu texto.',
    };
  }

  const issues: string[] = [];

  // 1. Mayúscula inicial
  if (!/^[A-ZÁÉÍÓÚÑ]/.test(text)) {
    issues.push('Tu párrafo debe iniciar con letra mayúscula.');
  }

  // 2. Punto final
  if (!/[.!?]$/.test(text)) {
    issues.push('Falta cerrar tu párrafo con un punto final (o signo de cierre).');
  }

  // 3. Cantidad mínima de palabras
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < minWords) {
    issues.push(
      `Llevas ${words.length} palabra(s). Intenta llegar al menos a ${minWords} palabras para desarrollar mejor tu idea.`
    );
  }

  // 4. Repetición excesiva: palabra importante (> 3 veces) sin contar artículos, preposiciones ni conectores
  const counts = new Map<string, number>();
  for (const rawWord of words) {
    const clean = rawWord
      .toLowerCase()
      .replace(/^[¡¿"'([{]+|[.,;:!?)"'\]}]+$/g, '');
    if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
    counts.set(clean, (counts.get(clean) ?? 0) + 1);
  }

  const repeated = Array.from(counts.entries())
    .filter(([, count]) => count > 3)
    .map(([word, count]) => `"${word}" (${count} veces)`);

  if (repeated.length > 0) {
    issues.push(
      `Repetición excesiva detectada: ${repeated.join(', ')}. Intenta usar sinónimos o variar tus palabras.`
    );
  }

  const disclaimer =
    'Revisión básica automática (mayúscula, punto final, extensión y repetición). Tu docente debe revisar el contenido y las ideas de tu párrafo.';

  if (issues.length === 0) {
    return {
      passed: true,
      feedbackItems: [
        `¡Muy bien! Tu párrafo tiene ${words.length} palabras y cumple con las reglas básicas de presentación.`,
      ],
      disclaimer,
    };
  }

  return {
    passed: false,
    feedbackItems: issues,
    disclaimer,
  };
}
