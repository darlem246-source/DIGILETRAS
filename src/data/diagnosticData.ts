import { DiagnosticAreaId, DiagnosticQuestion } from '../types/digiletras';

export const DIAGNOSTIC_AREAS: { id: DiagnosticAreaId; label: string }[] = [
  { id: 'letras', label: 'Letras y sílabas' },
  { id: 'vocabulario', label: 'Palabras y vocabulario' },
  { id: 'comprension', label: 'Comprensión lectora' },
  { id: 'ortografia', label: 'Ortografía y puntuación' },
  { id: 'redaccion', label: 'Redacción' },
];

// 15 preguntas del diagnóstico inicial: 5 áreas × 3 dificultades (fácil a difícil)
// Opciones mezcladas para que la respuesta correcta varie entre la 1.ª, 2.ª y 3.ª posición.
export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // Área 1: Letras y sílabas
  {
    id: 'q-letras-1',
    area: 'letras',
    areaLabel: 'Letras y sílabas',
    difficulty: 'facil',
    type: 'choice',
    prompt: '¿Cuántas sílabas tiene la palabra "plátano"?',
    promptSimple: '¿En cuántos golpes de voz se divide "plátano"?',
    options: ['2 sílabas', '4 sílabas', '3 sílabas'],
    correctOptionIndex: 2,
  },
  {
    id: 'q-letras-2',
    area: 'letras',
    areaLabel: 'Letras y sílabas',
    difficulty: 'media',
    type: 'choice',
    prompt: '¿Cuál es la separación correcta en sílabas de la palabra "biblioteca"?',
    promptSimple: 'Elige cómo se separa en sílabas la palabra "biblioteca".',
    options: ['bi-blio-te-ca', 'bi-bli-o-te-ca', 'bib-li-o-te-ca'],
    correctOptionIndex: 0,
  },
  {
    id: 'q-letras-3',
    area: 'letras',
    areaLabel: 'Letras y sílabas',
    difficulty: 'dificil',
    type: 'choice',
    prompt:
      '¿Cuál de estas palabras tiene un hiato (dos vocales juntas que se pronuncian en sílabas separadas)?',
    promptSimple:
      'Elige la palabra donde dos vocales juntas se separan en sílabas distintas.',
    options: ['agua', 'cielo', 'país'],
    correctOptionIndex: 2,
  },

  // Área 2: Palabras y vocabulario
  {
    id: 'q-vocab-1',
    area: 'vocabulario',
    areaLabel: 'Palabras y vocabulario',
    difficulty: 'facil',
    type: 'choice',
    prompt:
      '¿Qué significa la palabra "entusiasmo" en la oración: "Juan llegó con entusiasmo al taller de lectura"?',
    promptSimple: '¿Qué quiere decir "entusiasmo" en esa oración?',
    options: [
      'Alegría y ganas de participar',
      'Cansancio',
      'Miedo a equivocarse',
    ],
    correctOptionIndex: 0,
  },
  {
    id: 'q-vocab-2',
    area: 'vocabulario',
    areaLabel: 'Palabras y vocabulario',
    difficulty: 'media',
    type: 'choice',
    prompt:
      'Elige la palabra que completa mejor la oración: "En el acto cívico del politécnico, todos escucharon el Himno Nacional con mucho _______."',
    promptSimple: 'Completa la oración con la palabra correcta.',
    options: ['ruido', 'respeto', 'descuido'],
    correctOptionIndex: 1,
  },
  {
    id: 'q-vocab-3',
    area: 'vocabulario',
    areaLabel: 'Palabras y vocabulario',
    difficulty: 'dificil',
    type: 'choice',
    prompt:
      'Si el prefijo "re-" significa "volver a", ¿qué significa "reconstruir"?',
    promptSimple: '¿Qué significa la palabra "reconstruir"?',
    options: [
      'Destruir algo por completo',
      'Construir algo muy pequeño',
      'Volver a construir algo que se dañó',
    ],
    correctOptionIndex: 2,
  },

  // Área 3: Comprensión lectora
  {
    id: 'q-comp-1',
    area: 'comprension',
    areaLabel: 'Comprensión lectora',
    difficulty: 'facil',
    type: 'choice',
    readingText:
      'Cada mañana, Mateo guarda su cuaderno de español, toma un vaso de jugo de chinola y camina temprano hacia el Politécnico Ciudad del Conocimiento.',
    prompt: '¿Qué hace Mateo justo antes de caminar hacia el politécnico?',
    promptSimple: 'Según el texto, ¿qué hace Mateo antes de salir?',
    options: [
      'Lee un cuento en el aula',
      'Toma un vaso de jugo de chinola',
      'Juega pelota en el patio',
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'q-comp-2',
    area: 'comprension',
    areaLabel: 'Comprensión lectora',
    difficulty: 'media',
    type: 'choice',
    readingText:
      'En la escuela sembramos árboles de nim y colocamos botes para reciclar botellas plásticas. Así mantenemos el patio fresco, limpio y agradable para todos.',
    prompt: '¿Cuál es la idea principal del texto?',
    promptSimple: '¿De qué trata principalmente este texto?',
    options: [
      'Cuidar el ambiente escolar nos beneficia a todos',
      'El árbol de nim crece muy rápido',
      'Las botellas plásticas son caras',
    ],
    correctOptionIndex: 0,
  },
  {
    id: 'q-comp-3',
    area: 'comprension',
    areaLabel: 'Comprensión lectora',
    difficulty: 'dificil',
    type: 'choice',
    readingText:
      'En la última entrada del partido escolar de béisbol, el equipo iba perdiendo por una carrera. En lugar de discutir, los compañeros animaron al bateador y celebraron cada jugada hasta ganar.',
    prompt: '¿Qué demuestra la actitud del equipo?',
    promptSimple: '¿Qué nos enseña la forma en que actuó el equipo?',
    options: [
      'Que no les importaba el resultado',
      'Que el partido duró poco tiempo',
      'Que el trabajo en equipo y el apoyo ayudan a superar dificultades',
    ],
    correctOptionIndex: 2,
  },

  // Área 4: Ortografía y puntuación
  {
    id: 'q-orto-1',
    area: 'ortografia',
    areaLabel: 'Ortografía y puntuación',
    difficulty: 'facil',
    type: 'choice',
    prompt:
      '¿Cuál oración usa correctamente la mayúscula inicial y el punto final?',
    promptSimple: 'Elige la oración que empieza con mayúscula y termina en punto.',
    options: [
      'el domingo visitamos la Zona Colonial',
      'El domingo visitamos la Zona Colonial.',
      'El Domingo Visitamos La zona colonial',
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'q-orto-2',
    area: 'ortografia',
    areaLabel: 'Ortografía y puntuación',
    difficulty: 'media',
    type: 'choice',
    prompt: 'Elige la palabra escrita correctamente:',
    promptSimple: '¿Cuál palabra está bien escrita?',
    options: ['árvol', 'arvol', 'árbol'],
    correctOptionIndex: 2,
  },
  {
    id: 'q-orto-3',
    area: 'ortografia',
    areaLabel: 'Ortografía y puntuación',
    difficulty: 'dificil',
    type: 'choice',
    prompt: '¿Cuál oración usa correctamente las comas para enumerar?',
    promptSimple: 'Elige la oración donde las comas separan bien los elementos.',
    options: [
      'Compré mango, chinola, lechosa y guineo.',
      'Compré mango chinola, lechosa, y guineo.',
      'Compré, mango chinola lechosa y, guineo.',
    ],
    correctOptionIndex: 0,
  },

  // Área 5: Redacción
  {
    id: 'q-red-1',
    area: 'redaccion',
    areaLabel: 'Redacción',
    difficulty: 'facil',
    type: 'choice',
    prompt:
      'Elige el mejor conector: "Practiqué mi lectura durante toda la semana; _______, hoy leo con mayor seguridad."',
    promptSimple: '¿Qué palabra une mejor estas dos ideas?',
    options: ['sin embargo', 'por eso', 'mientras'],
    correctOptionIndex: 1,
  },
  {
    id: 'q-red-2',
    area: 'redaccion',
    areaLabel: 'Redacción',
    difficulty: 'media',
    type: 'order',
    prompt: 'Ordena los bloques para formar una oración clara y correcta:',
    promptSimple: 'Toca los bloques en el orden correcto para armar la oración:',
    orderTokens: ['sobre el Malecón', 'muy divertido', 'Mi grupo', 'escribió un cuento'],
    correctOrder: ['Mi grupo', 'escribió un cuento', 'muy divertido', 'sobre el Malecón'],
  },
  {
    id: 'q-red-3',
    area: 'redaccion',
    areaLabel: 'Redacción',
    difficulty: 'dificil',
    type: 'choice',
    prompt:
      'Elige el mejor conector para unir estas ideas: "Llovió fuerte a la salida de clases; _______, logramos llegar secos a la parada."',
    promptSimple: 'Elige la palabra correcta para conectar las dos ideas:',
    options: ['además', 'porque', 'sin embargo'],
    correctOptionIndex: 2,
  },
];
