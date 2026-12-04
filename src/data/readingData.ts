import { ReadingLesson } from '../types/digiletras';

// 5 lecturas originales (una por cada nivel de la ruta), con contexto dominicano
// y opciones de longitud equilibrada en los niveles superiores.
export const READING_LESSONS: ReadingLesson[] = [
  {
    levelId: 'fundamentos',
    levelNumber: 1,
    levelTitle: 'Fundamentos',
    title: 'Un desayuno con sabor dominicano',
    sentences: [
      'En casa de Sofía, los sábados huelen a mangú recién hecho.',
      'Su abuela prepara el plátano verde con cariño mientras suena un merengue suave en la radio.',
      'Antes de ir al ensayo del politécnico, Sofía comparte la mesa con su familia y agradece ese momento.',
    ],
    glossary: [
      {
        term: 'mangú',
        meaning:
          'Plato típico dominicano hecho con plátanos verdes hervidos y majados.',
      },
      {
        term: 'merengue',
        meaning:
          'Género musical y baile tradicional de la República Dominicana.',
      },
    ],
    questions: [
      {
        id: 'lec-n1-q1',
        prompt: '¿Qué día de la semana se prepara el mangú en casa de Sofía?',
        promptSimple: '¿Qué día hacen mangú en casa de Sofía?',
        options: ['Los lunes', 'Los domingos', 'Los sábados'],
        correctOptionIndex: 2,
        explanation:
          'Al inicio de la lectura se indica que los sábados huelen a mangú recién hecho.',
      },
      {
        id: 'lec-n1-q2',
        prompt: '¿Qué música suena en la radio mientras cocinan?',
        promptSimple: '¿Qué canción o ritmo suena en la radio?',
        options: ['Un merengue suave', 'Una bachata rápida', 'Un son antiguo'],
        correctOptionIndex: 0,
        explanation:
          'El texto cuenta que mientras la abuela cocina, suena un merengue suave en la radio.',
      },
      {
        id: 'lec-n1-q3',
        prompt: '¿Adónde va Sofía después de compartir la mesa?',
        promptSimple: '¿Adónde va Sofía al terminar de desayunar?',
        options: [
          'Al parque central',
          'Al ensayo del politécnico',
          'A la playa',
        ],
        correctOptionIndex: 1,
        explanation:
          'Antes de ir al ensayo del politécnico, Sofía comparte el desayuno con su familia.',
      },
    ],
  },
  {
    levelId: 'lectura_basica',
    levelNumber: 2,
    levelTitle: 'Lectura básica',
    title: 'Tarde de pelota en el play del barrio',
    sentences: [
      'Cada viernes por la tarde, Luis y sus compañeros se reúnen en el play cercano a la escuela.',
      'Antes de empezar el juego, revisan que el terreno esté limpio y reparten el agua entre todos.',
      'Luis prefiere jugar en el jardín central porque le gusta correr tras la pelota y animar a su novena.',
    ],
    glossary: [
      {
        term: 'play',
        meaning:
          'Campo o estadio donde se juega béisbol en República Dominicana.',
      },
      {
        term: 'novena',
        meaning:
          'Equipo de béisbol formado por nueve jugadores en el terreno.',
      },
    ],
    questions: [
      {
        id: 'lec-n2-q1',
        prompt: '¿Qué hacen los compañeros antes de comenzar el partido?',
        promptSimple: '¿Qué hace el grupo antes de empezar a jugar?',
        options: [
          'Compran guantes nuevos',
          'Revisan que el terreno esté limpio y reparten el agua',
          'Se sientan a ver televisión',
        ],
        correctOptionIndex: 1,
        explanation:
          'Antes de empezar el juego, cuidan que el terreno esté limpio y reparten el agua.',
      },
      {
        id: 'lec-n2-q2',
        prompt: '¿En qué posición prefiere jugar Luis?',
        promptSimple: '¿Dónde le gusta jugar a Luis?',
        options: ['Lanzador', 'Receptor', 'En el jardín central'],
        correctOptionIndex: 2,
        explanation:
          'El texto dice que Luis prefiere el jardín central para correr tras la pelota.',
      },
      {
        id: 'lec-n2-q3',
        prompt: '¿Qué demuestra la actitud del grupo al limpiar el play?',
        promptSimple: '¿Qué muestra el grupo al limpiar el campo?',
        options: [
          'Cuidado y respeto por su espacio deportivo',
          'Prisa por irse a casa',
          'Miedo de perder el juego',
        ],
        correctOptionIndex: 0,
        explanation:
          'Mantener limpio el terreno refleja respeto y cuidado por un lugar compartido.',
      },
    ],
  },
  {
    levelId: 'comprension',
    levelNumber: 3,
    levelTitle: 'Comprensión',
    title: 'Cuidemos nuestras costas y el Malecón',
    sentences: [
      'Caminar por el Malecón al atardecer permite disfrutar la brisa del mar Caribe y conversar en familia.',
      'Sin embargo, cuando alguien deja fundas o botellas en la acera, el viento las arrastra hacia el agua y afecta a los peces.',
      'Por eso, varios clubes estudiantiles organizan jornadas mensuales para recoger desechos y recordar que proteger la costa es tarea de todos.',
    ],
    glossary: [
      {
        term: 'Malecón',
        meaning:
          'Avenida costera frente al mar, muy visitada para caminar y compartir.',
      },
      {
        term: 'jornadas',
        meaning:
          'Actividades organizadas en grupo para lograr una meta común.',
      },
    ],
    questions: [
      {
        id: 'lec-n3-q1',
        prompt:
          'Según el texto, ¿qué ocurre cuando alguien deja botellas o fundas en la acera?',
        promptSimple: '¿Qué pasa si dejan basura en la acera?',
        options: [
          'Los comercios cercanos las recogen al instante',
          'El viento las arrastra al mar y afecta a los peces',
          'Las lluvias las llevan lejos de la zona costera',
        ],
        correctOptionIndex: 1,
        explanation:
          'La lectura señala que el viento arrastra esos desechos hacia el agua y afecta a los peces.',
      },
      {
        id: 'lec-n3-q2',
        prompt: '¿Cuál es la idea principal del texto?',
        promptSimple: '¿Cuál es el mensaje más importante de la lectura?',
        options: [
          'Cuidar el Malecón protege el mar y es tarea de todos',
          'Visitar el Malecón ayuda a conocer nuevos comercios',
          'Limpiar las calles corresponde solo al ayuntamiento',
        ],
        correctOptionIndex: 0,
        explanation:
          'Todo el texto resalta la importancia de no dejar basura y colaborar para cuidar la costa.',
      },
      {
        id: 'lec-n3-q3',
        prompt: '¿Por qué los clubes estudiantiles hacen jornadas cada mes?',
        promptSimple: '¿Para qué organizan limpiezas los clubes?',
        options: [
          'Para cerrar el paso a los visitantes del malecón',
          'Para vender botellas recicladas en la comunidad',
          'Para recoger desechos y crear conciencia local',
        ],
        correctOptionIndex: 2,
        explanation:
          'Las jornadas buscan recoger basura y recordar a todos que debemos proteger la costa.',
      },
    ],
  },
  {
    levelId: 'escritura',
    levelNumber: 4,
    levelTitle: 'Escritura',
    title: 'El rincón de lectura del Liceo Mirador',
    sentences: [
      'En el Liceo Mirador del Este, los estudiantes de secundaria transformaron un aula vacía en un espacio acogedor para leer y redactar.',
      'Primero pintaron las paredes con colores claros; luego clasificaron novelas, diccionarios y crónicas dominicanas en estantes de madera.',
      'Hoy ese rincón recibe a decenas de jóvenes que descubren el poder de la palabra escrita para contar sus propias historias.',
    ],
    glossary: [
      {
        term: 'rincón',
        meaning:
          'Espacio pequeño y especial adaptado para leer o trabajar con calma.',
      },
      {
        term: 'palabra escrita',
        meaning:
          'Uso de textos para expresar ideas, relatos o argumentos con claridad.',
      },
    ],
    questions: [
      {
        id: 'lec-n4-q1',
        prompt:
          '¿Qué hicieron los estudiantes del Liceo Mirador del Este en primer lugar?',
        promptSimple: '¿Qué hicieron primero los jóvenes del liceo?',
        options: [
          'Escribieron un periódico escolar para el liceo',
          'Clasificaron los libros nuevos en los estantes',
          'Pintaron las paredes del aula con colores claros',
        ],
        correctOptionIndex: 2,
        explanation:
          'El conector "Primero" señala que pintaron las paredes antes de organizar los libros.',
      },
      {
        id: 'lec-n4-q2',
        prompt:
          '¿Qué función cumplen los conectores "Primero" y "luego" en el texto?',
        promptSimple: '¿Para qué sirven "Primero" y "luego" en la lectura?',
        options: [
          'Ordenan en el tiempo los pasos de los jóvenes',
          'Comparan el liceo con otras escuelas cercanas',
          'Explican por qué cerraron el aula anteriormente',
        ],
        correctOptionIndex: 0,
        explanation:
          'Los conectores temporales ayudan a seguir el orden en que ocurrieron las acciones.',
      },
      {
        id: 'lec-n4-q3',
        prompt: '¿Qué logran los jóvenes al visitar este espacio del liceo?',
        promptSimple: '¿Qué descubren los estudiantes en ese rincón?',
        options: [
          'Memorizar páginas largas antes de cada examen',
          'Descubrir el valor de escribir sus propias historias',
          'Evitar las tareas de lectura en sus hogares',
        ],
        correctOptionIndex: 1,
        explanation:
          'Al final del texto se destaca que allí descubren el poder de escribir sus propias historias.',
      },
    ],
  },
  {
    levelId: 'produccion_avanzada',
    levelNumber: 5,
    levelTitle: 'Producción avanzada',
    title: 'Voces jóvenes desde el Cibao hasta el Sur',
    sentences: [
      'Desde las montañas frescas de Constanza hasta los senderos soleados de Barahona, cada región de nuestro país guarda relatos valiosos.',
      'Cuando un estudiante investiga las tradiciones de su comunidad y las redacta con claridad, convierte la memoria oral en un patrimonio duradero.',
      'Escribir con coherencia, buena puntuación y vocabulario preciso permite que nuestras ideas viajen más allá del aula y dialoguen con el mundo.',
    ],
    glossary: [
      {
        term: 'patrimonio',
        meaning:
          'Conjunto de historias, costumbres y bienes valiosos que pertenecen a una comunidad.',
      },
      {
        term: 'coherencia',
        meaning:
          'Cualidad de un texto cuyas ideas están conectadas de forma lógica y clara.',
      },
    ],
    questions: [
      {
        id: 'lec-n5-q1',
        prompt:
          '¿Qué logra un estudiante cuando investiga y escribe las tradiciones de su comunidad?',
        promptSimple: '¿Qué consigue quien escribe las historias de su pueblo?',
        options: [
          'Convierte la memoria oral en un patrimonio duradero',
          'Cambia los hechos reales por relatos inventados',
          'Reemplaza las fiestas locales por textos breves',
        ],
        correctOptionIndex: 0,
        explanation:
          'Al escribir los relatos hablados de la comunidad, esa memoria cultural perdura en el tiempo.',
      },
      {
        id: 'lec-n5-q2',
        prompt:
          'Según el texto, ¿qué permite que nuestras ideas dialoguen con el mundo?',
        promptSimple: '¿Qué ayuda a que otros entiendan bien nuestros escritos?',
        options: [
          'Usar únicamente oraciones muy largas y técnicas',
          'Escribir con coherencia, puntuación y precisión',
          'Evitar los signos de puntuación en cada párrafo',
        ],
        correctOptionIndex: 1,
        explanation:
          'La coherencia, la buena puntuación y el vocabulario preciso hacen claro cualquier mensaje.',
      },
      {
        id: 'lec-n5-q3',
        prompt: '¿Cuál es el propósito principal de este texto?',
        promptSimple: '¿Para qué se escribió esta lectura?',
        options: [
          'Describir el clima fresco de Constanza y el Sur',
          'Explicar las rutas terrestres hacia Barahona',
          'Motivar a valorar y escribir la cultura nacional',
        ],
        correctOptionIndex: 2,
        explanation:
          'El texto anima a investigar las tradiciones de todo el país y redactarlas con cuidado.',
      },
    ],
  },
];
