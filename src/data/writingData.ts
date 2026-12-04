import { WritingActivity } from '../types/digiletras';

// 10 actividades del Laboratorio de Escritura (2 por nivel, de menor a mayor dificultad)
export const WRITING_ACTIVITIES: WritingActivity[] = [
  // NIVEL 1: FUNDAMENTOS
  {
    id: 'esc-n1-a1',
    levelId: 'fundamentos',
    levelNumber: 1,
    orderIndex: 1,
    type: 'ordenar',
    title: 'Arma la oración',
    instruction:
      'Ordena los bloques para formar una oración clara (puede haber más de un orden válido).',
    instructionSimple: 'Toca los bloques en orden para formar una oración.',
    tokens: ['de mango', 'Ana', 'jugo', 'toma'],
    acceptedOrders: [
      ['Ana', 'toma', 'jugo', 'de mango'],
      ['Jugo', 'de mango', 'toma', 'Ana'],
    ],
  },
  {
    id: 'esc-n1-a2',
    levelId: 'fundamentos',
    levelNumber: 1,
    orderIndex: 2,
    type: 'completar',
    title: 'Completa con sentido',
    instruction: 'Elige la palabra que completa correctamente la oración.',
    instructionSimple: 'Escoge la palabra que encaja mejor en el espacio.',
    sentenceBefore: 'En el patio de la escuela sembramos una mata de',
    sentenceAfter: 'para tener sombra.',
    options: ['cuaderno', 'mango', 'zapato'],
    correctOptionIndex: 1,
  },

  // NIVEL 2: LECTURA BÁSICA
  {
    id: 'esc-n2-a1',
    levelId: 'lectura_basica',
    levelNumber: 2,
    orderIndex: 1,
    type: 'ordenar',
    title: 'Ordena la escena escolar',
    instruction:
      'Forma una oración con sentido usando todas las fichas. Puedes empezar por el sujeto o por el lugar.',
    instructionSimple: 'Ordena las fichas para contar qué hace Mateo.',
    tokens: ['en el aula', 'lee', 'Mateo', 'un cuento'],
    acceptedOrders: [
      ['Mateo', 'lee', 'un cuento', 'en el aula'],
      ['Lee', 'Mateo', 'un cuento', 'en el aula'],
      ['En el aula', 'Mateo', 'lee', 'un cuento'],
      ['En el aula', 'lee', 'Mateo', 'un cuento'],
      ['En el aula', 'lee', 'un cuento', 'Mateo'],
      ['Mateo', 'en el aula', 'lee', 'un cuento'],
      ['Mateo', 'lee', 'en el aula', 'un cuento'],
      ['Un cuento', 'lee', 'Mateo', 'en el aula'],
    ],
  },
  {
    id: 'esc-n2-a2',
    levelId: 'lectura_basica',
    levelNumber: 2,
    orderIndex: 2,
    type: 'completar',
    title: 'Elige la palabra precisa',
    instruction: 'Completa la oración pensando en qué objeto sirve para guardar libros.',
    instructionSimple: 'Toca la palabra correcta para completar la idea.',
    sentenceBefore: 'Antes de entrar a clase, guardamos los libros en la',
    sentenceAfter: '.',
    options: ['pizarra', 'cancha', 'mochila'],
    correctOptionIndex: 2,
  },

  // NIVEL 3: COMPRENSIÓN
  {
    id: 'esc-n3-a1',
    levelId: 'comprension',
    levelNumber: 3,
    orderIndex: 1,
    type: 'completar',
    title: 'Conecta causa y resultado',
    instruction: 'Selecciona el conector que une correctamente la causa con su resultado.',
    instructionSimple: 'Elige la palabra que mejor une las dos partes.',
    sentenceBefore: 'Estudiamos juntos en la biblioteca;',
    sentenceAfter: ', entendimos todo el tema.',
    options: ['por eso', 'aunque', 'mientras'],
    correctOptionIndex: 0,
  },
  {
    id: 'esc-n3-a2',
    levelId: 'comprension',
    levelNumber: 3,
    orderIndex: 2,
    type: 'corregir',
    title: 'Corrige la oración',
    instruction:
      'Revisa la mayúscula inicial, la ortografía de "vamos" y el punto final en este texto:',
    instructionSimple: 'Arregla la mayúscula, la palabra mal escrita y el punto final.',
    originalText: 'el sábado bamos a leer en grupo',
    correctionRuleSetId: 'n3',
    hintText: 'Ejemplo de guía: empieza con "El", escribe "vamos" con v y termina con ".".',
  },

  // NIVEL 4: ESCRITURA
  {
    id: 'esc-n4-a1',
    levelId: 'escritura',
    levelNumber: 4,
    orderIndex: 1,
    type: 'corregir',
    title: 'Mayúsculas, tildes y comas',
    instruction:
      'Corrige la mayúscula inicial, el nombre propio "Carla", las tildes y la coma enumerativa:',
    instructionSimple: 'Pon mayúsculas, la coma que falta, las tildes y el punto final.',
    originalText: 'mi amiga carla llevó lápices cuadernos y un libro de poesía',
    correctionRuleSetId: 'n4',
    hintText: 'Revisa: "Mi", "Carla", "lápices," y el punto final.',
  },
  {
    id: 'esc-n4-a2',
    levelId: 'escritura',
    levelNumber: 4,
    orderIndex: 2,
    type: 'parrafo',
    title: 'Tu actividad favorita',
    instruction:
      'Escribe un párrafo corto (mínimo 20 palabras) explicando qué actividad disfrutas más en tu centro educativo y por qué.',
    instructionSimple: 'Escribe al menos 20 palabras sobre lo que más te gusta hacer en tu escuela.',
    minWords: 20,
    promptGuide: 'Recuerda empezar con mayúscula, terminar con punto y variar tus palabras.',
  },

  // NIVEL 5: PRODUCCIÓN AVANZADA
  {
    id: 'esc-n5-a1',
    levelId: 'produccion_avanzada',
    levelNumber: 5,
    orderIndex: 1,
    type: 'corregir',
    title: 'Edición de borrador',
    instruction:
      'Corrige las mayúsculas de lugar ("Santo Domingo"), las tildes y la puntuación alrededor de "sin embargo". Se acepta "feria del libro" o "Feria del Libro".',
    instructionSimple: 'Corrige mayúsculas, tildes y la puntuación de "sin embargo".',
    originalText:
      'en santo domingo llovió temprano sin embargo la feria del libro siguió con mucha alegría',
    correctionRuleSetId: 'n5',
    hintText:
      'Puedes usar "; sin embargo," o ". Sin embargo," y cerrar con punto final.',
  },
  {
    id: 'esc-n5-a2',
    levelId: 'produccion_avanzada',
    levelNumber: 5,
    orderIndex: 2,
    type: 'parrafo',
    title: 'Párrafo de opinión',
    instruction:
      'Redacta un párrafo (mínimo 30 palabras) explicando por qué leer y escribir bien ayuda a los jóvenes de tu comunidad a alcanzar sus metas.',
    instructionSimple:
      'Escribe al menos 30 palabras explicando por qué leer y escribir te ayuda a crecer.',
    minWords: 30,
    promptGuide:
      'Usa al menos una idea principal y un ejemplo cercano con buena puntuación.',
  },
];
