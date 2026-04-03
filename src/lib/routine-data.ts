export interface Exercise {
  id: string;
  name: string;
  sets: string;
  weight: string;
  rest: string;
  notes: string;
  image?: string;
}

const IMG = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises";

export interface WarmupItem {
  id: string;
  name: string;
  detail: string;
}

export interface StretchItem {
  id: string;
  name: string;
  duration: string;
  how: string;
}

export interface DayRoutine {
  id: string;
  dayName: string;
  title: string;
  focus: string;
  warmupGeneral: WarmupItem[];
  warmupSpecific: { description: string; steps: string[] };
  exercises: Exercise[];
  tips: { title: string; content: string }[];
  stretches: StretchItem[];
}

export const DAYS: DayRoutine[] = [
  {
    id: "lunes",
    dayName: "Lunes",
    title: "Tren Superior A",
    focus: "Empuje + Correctivo Postural",
    warmupGeneral: [
      {
        id: "w1",
        name: "Circulos de brazos",
        detail: "15 hacia adelante + 15 hacia atras. Empezar chicos, hacerlos cada vez mas grandes.",
      },
      {
        id: "w2",
        name: "YTWL en pared",
        detail:
          "Espalda pegada a la pared, brazos tocando la pared. Y: brazos arriba en diagonal, pulgares atras (3s). T: brazos abiertos altura del hombro (3s). W: codos doblados abajo, apretar escapulas (3s). L: codos pegados al cuerpo a 90°, rotar antebrazos hacia afuera (3s). 5 rondas completas.",
      },
      {
        id: "w3",
        name: "Retraccion de escapulas",
        detail: 'Llevar hombros hacia atras y abajo ("meter escapulas en los bolsillos traseros"). Sostener 3 seg x 10 reps.',
      },
      {
        id: "w4",
        name: "Gato-vaca de pie",
        detail: "Manos en las rodillas. Arquear espalda (mirar al techo) → Redondear espalda (mirar al ombligo). 10 reps lentas.",
      },
    ],
    warmupSpecific: {
      description: "Calentamiento con peso para Chest Press",
      steps: [
        "Serie 1: 10 reps al 50% del peso de trabajo — pausa 1 min",
        "Serie 2: 10 reps al 50% con ritmo mas rapido — pausa 1 min",
        "Serie 3: 4 reps al 70% del peso de trabajo — pausa 1 min",
      ],
    },
    exercises: [
      { id: "e1", name: "Chest Press maquina", sets: "3 x 8-10", weight: "33-40-47 kg", rest: "2-3 min", notes: "Mas pesado que antes, controlar la bajada", image: `${IMG}/Machine_Bench_Press/0.jpg` },
      { id: "e2", name: "Shoulder Press maquina", sets: "3 x 10-12", weight: "15-20-25 kg", rest: "2 min", notes: "Sin impulso, controlado", image: `${IMG}/Machine_Shoulder_Military_Press/0.jpg` },
      { id: "e3", name: "Extension triceps en polea", sets: "3 x 10-12", weight: "13.75-16.25-18.75 kg", rest: "90 seg", notes: "Codos fijos pegados al cuerpo", image: `${IMG}/Triceps_Pushdown_-_Rope_Attachment/0.jpg` },
      { id: "e4", name: "Face Pull en polea", sets: "3 x 15", weight: "7.5-10-10 kg", rest: "60 seg", notes: "CLAVE POSTURAL — apretar escapulas al final", image: `${IMG}/Face_Pull/0.jpg` },
      { id: "e5", name: "Plancha frontal", sets: "3 x 30-45 seg", weight: "—", rest: "60 seg", notes: "Core firme, no dejar caer la cadera", image: `${IMG}/Plank/1.jpg` },
    ],
    tips: [
      {
        title: "Como hacer el Face Pull",
        content:
          "Polea a la altura de la cara. Agarre con cuerda (rope attachment) o dos manijas. Jalar hacia la cara separando las manos al final. Apretar las escapulas 1 segundo arriba. Peso LIGERO, enfocarse en sentir la espalda alta.",
      },
    ],
    stretches: [
      { id: "s1", name: "Pectoral en puerta/poste", duration: "30 seg x lado", how: "Antebrazo en el marco, girar el cuerpo al lado contrario" },
      { id: "s2", name: "Hombro cruzado", duration: "30 seg x lado", how: "Brazo extendido al lado contrario, presionar con la otra mano" },
      { id: "s3", name: "Triceps", duration: "20 seg x lado", how: "Brazo detras de la cabeza, empujar codo suavemente" },
      { id: "s4", name: "Chin Tuck", duration: "5 seg x 10 reps", how: 'Llevar la barbilla hacia atras ("hacer papada a proposito")' },
      { id: "s5", name: "Trapecio/cuello", duration: "20 seg x lado", how: "Inclinar cabeza (oreja al hombro), ayudar con la mano suavemente" },
    ],
  },
  {
    id: "martes",
    dayName: "Martes",
    title: "Tren Inferior A",
    focus: "Cuadriceps + Core",
    warmupGeneral: [
      { id: "w1", name: "Bicicleta estatica", detail: "3 minutos a ritmo suave. Alternativa: caminadora con inclinacion a paso rapido." },
      { id: "w2", name: "Sentadilla sin peso (air squat)", detail: "15 reps, bajar lo mas profundo posible manteniendo espalda recta." },
      { id: "w3", name: "Estocadas caminando sin peso", detail: "10 pasos totales (5 cada pierna)." },
      {
        id: "w4",
        name: "Balanceo de pierna",
        detail: "Apoyado en algo estable. 10 balanceos adelante-atras cada pierna. 10 balanceos laterales cada pierna.",
      },
    ],
    warmupSpecific: {
      description: "Calentamiento con peso para Leg Press",
      steps: [
        "Serie 1: 10 reps al 50% — pausa 1 min",
        "Serie 2: 10 reps al 50% con ritmo mas rapido — pausa 1 min",
        "Serie 3: 4 reps al 70% — pausa 1 min",
      ],
    },
    exercises: [
      { id: "e1", name: "Leg Press", sets: "3 x 8-10", weight: "125-135-135 kg", rest: "2-3 min", notes: "Pies al centro de la plataforma", image: `${IMG}/Leg_Press/0.jpg` },
      { id: "e2", name: "Sentadilla Goblet con mancuerna", sets: "3 x 12", weight: "8-10-12 kg", rest: "2 min", notes: "Mancuerna al pecho, bajar profundo", image: `${IMG}/Goblet_Squat/0.jpg` },
      { id: "e3", name: "Extension de cuadriceps maquina", sets: "3 x 12", weight: "Empezar ligero", rest: "90 seg", notes: "Subir lento, bajar controlado", image: `${IMG}/Leg_Extensions/0.jpg` },
      { id: "e4", name: "Elevacion de talones (pantorrillas)", sets: "3 x 15", weight: "Peso moderado", rest: "60 seg", notes: "Pausa de 1 seg arriba", image: `${IMG}/Standing_Calf_Raises/0.jpg` },
      { id: "e5", name: "Dead Bug", sets: "3 x 10 cada lado", weight: "—", rest: "60 seg", notes: "Espalda baja PEGADA al piso siempre", image: `${IMG}/Dead_Bug/0.jpg` },
    ],
    tips: [
      {
        title: "Como hacer el Dead Bug",
        content:
          "Acostado boca arriba, brazos extendidos al techo, rodillas a 90°. Extender brazo derecho + pierna izquierda al mismo tiempo (sin tocar el piso). Volver al centro, repetir lado contrario. La espalda baja NO se debe despegar del piso en ningun momento.",
      },
    ],
    stretches: [
      { id: "s1", name: "Flexor de cadera", duration: "30 seg x lado", how: "Posicion de estocada, rodilla trasera en el piso, empujar cadera hacia adelante" },
      { id: "s2", name: "Cuadriceps de pie", duration: "30 seg x lado", how: "Agarrar tobillo por detras, talon al gluteo, rodillas juntas" },
      { id: "s3", name: "Isquiotibiales", duration: "30 seg x lado", how: "Pierna extendida en banco bajo, inclinar desde la cadera" },
      { id: "s4", name: "Gluteo (figura 4)", duration: "30 seg x lado", how: "Sentado, cruzar tobillo sobre rodilla opuesta, inclinarse adelante" },
      { id: "s5", name: "Pantorrilla en pared", duration: "20 seg x lado", how: "Punta del pie contra la pared, talon en el piso, inclinarse" },
    ],
  },
  {
    id: "jueves",
    dayName: "Jueves",
    title: "Tren Superior B",
    focus: "Jalon/Espalda + Postura",
    warmupGeneral: [
      {
        id: "w1",
        name: "Circulos de brazos",
        detail: "15 hacia adelante + 15 hacia atras. Empezar chicos, hacerlos cada vez mas grandes.",
      },
      {
        id: "w2",
        name: "YTWL en pared",
        detail:
          "Espalda pegada a la pared, brazos tocando la pared. Y: brazos arriba en diagonal, pulgares atras (3s). T: brazos abiertos altura del hombro (3s). W: codos doblados abajo, apretar escapulas (3s). L: codos pegados al cuerpo a 90°, rotar antebrazos hacia afuera (3s). 5 rondas completas.",
      },
      {
        id: "w3",
        name: "Retraccion de escapulas",
        detail: 'Llevar hombros hacia atras y abajo ("meter escapulas en los bolsillos traseros"). Sostener 3 seg x 10 reps.',
      },
      {
        id: "w4",
        name: "Gato-vaca de pie",
        detail: "Manos en las rodillas. Arquear espalda (mirar al techo) → Redondear espalda (mirar al ombligo). 10 reps lentas.",
      },
    ],
    warmupSpecific: {
      description: "Calentamiento con peso para Lat Pulldown",
      steps: [
        "Serie 1: 10 reps al 50% del peso de trabajo — pausa 1 min",
        "Serie 2: 10 reps al 50% con ritmo mas rapido — pausa 1 min",
        "Serie 3: 4 reps al 70% del peso de trabajo — pausa 1 min",
      ],
    },
    exercises: [
      { id: "e1", name: "Jalon al pecho (Lat Pulldown)", sets: "3 x 8-10", weight: "33-40-47 kg", rest: "2-3 min", notes: "Agarre ancho, jalar hacia el pecho", image: `${IMG}/Wide-Grip_Lat_Pulldown/0.jpg` },
      { id: "e2", name: "Remo sentado en polea", sets: "3 x 10-12", weight: "26-33-40 kg", rest: "2 min", notes: "Apretar escapulas 1 seg al final", image: `${IMG}/Seated_Cable_Rows/0.jpg` },
      { id: "e3", name: "Curl de biceps en polea", sets: "3 x 10-12", weight: "11.25-13.75-16.25 kg", rest: "90 seg", notes: "Codos fijos, sin balancear el cuerpo", image: `${IMG}/Standing_Biceps_Cable_Curl/0.jpg` },
      { id: "e4", name: "Face Pull en polea", sets: "3 x 15", weight: "7.5-10-10 kg", rest: "60 seg", notes: "Mismo que el lunes — apretar atras", image: `${IMG}/Face_Pull/0.jpg` },
      { id: "e5", name: "Extension de espalda (hiperextension)", sets: "3 x 12-15", weight: "Solo peso corporal", rest: "60 seg", notes: "Subir hasta paralelo, no mas alla. Alt: Superman en piso", image: `${IMG}/Hyperextensions_Back_Extensions/0.jpg` },
    ],
    tips: [
      {
        title: "Si no hay banco de hiperextensiones",
        content:
          "Alternativa: Superman en el piso — acostado boca abajo, levantar brazos y piernas al mismo tiempo, sostener 3 seg arriba, 12 reps.",
      },
    ],
    stretches: [
      { id: "s1", name: "Pectoral en puerta/poste", duration: "30 seg x lado", how: "Antebrazo en el marco, girar el cuerpo al lado contrario" },
      { id: "s2", name: "Hombro cruzado", duration: "30 seg x lado", how: "Brazo extendido al lado contrario, presionar con la otra mano" },
      { id: "s3", name: "Triceps", duration: "20 seg x lado", how: "Brazo detras de la cabeza, empujar codo suavemente" },
      { id: "s4", name: "Chin Tuck", duration: "5 seg x 10 reps", how: 'Llevar la barbilla hacia atras ("hacer papada a proposito")' },
      { id: "s5", name: "Trapecio/cuello", duration: "20 seg x lado", how: "Inclinar cabeza (oreja al hombro), ayudar con la mano suavemente" },
    ],
  },
  {
    id: "viernes",
    dayName: "Viernes",
    title: "Tren Inferior B",
    focus: "Posterior + Gluteos",
    warmupGeneral: [
      { id: "w1", name: "Bicicleta estatica", detail: "3 minutos a ritmo suave. Alternativa: caminadora con inclinacion a paso rapido." },
      { id: "w2", name: "Sentadilla sin peso (air squat)", detail: "15 reps, bajar lo mas profundo posible manteniendo espalda recta." },
      { id: "w3", name: "Estocadas caminando sin peso", detail: "10 pasos totales (5 cada pierna)." },
      {
        id: "w4",
        name: "Balanceo de pierna",
        detail: "Apoyado en algo estable. 10 balanceos adelante-atras cada pierna. 10 balanceos laterales cada pierna.",
      },
    ],
    warmupSpecific: {
      description: "Calentamiento con peso para Leg Press",
      steps: [
        "Serie 1: 10 reps al 50% — pausa 1 min",
        "Serie 2: 10 reps al 50% con ritmo mas rapido — pausa 1 min",
        "Serie 3: 4 reps al 70% — pausa 1 min",
      ],
    },
    exercises: [
      { id: "e1", name: "Leg Press", sets: "3 x 10-12", weight: "105-115-125 kg", rest: "2-3 min", notes: "Pies MAS ARRIBA en la plataforma = mas gluteo", image: `${IMG}/Leg_Press/0.jpg` },
      { id: "e2", name: "Curl de pierna (femoral) maquina", sets: "3 x 12", weight: "Empezar ligero", rest: "90 seg", notes: "Apretar arriba 1 seg", image: `${IMG}/Seated_Leg_Curl/0.jpg` },
      { id: "e3", name: "Hip Thrust en Smith o banco", sets: "3 x 12", weight: "Solo barra o peso ligero", rest: "2 min", notes: "Apretar gluteos FUERTE arriba", image: `${IMG}/Barbell_Hip_Thrust/0.jpg` },
      { id: "e4", name: "Elevacion de talones (pantorrillas)", sets: "3 x 15", weight: "Peso moderado", rest: "60 seg", notes: "Pausa de 1 seg arriba", image: `${IMG}/Standing_Calf_Raises/0.jpg` },
      { id: "e5", name: "Plancha lateral", sets: "3 x 20-30 seg/lado", weight: "—", rest: "60 seg", notes: "Cuerpo recto como una tabla", image: `${IMG}/Push_Up_to_Side_Plank/0.jpg` },
    ],
    tips: [
      {
        title: "Como hacer el Hip Thrust",
        content:
          "Espalda alta apoyada en un banco, pies en el piso separados al ancho de cadera. Subir la cadera hasta que el torso quede paralelo al piso. Apretar los gluteos FUERTE arriba 1 segundo. Bajar controlado. Empezar solo con peso corporal la primera semana para aprender el movimiento.",
      },
    ],
    stretches: [
      { id: "s1", name: "Flexor de cadera", duration: "30 seg x lado", how: "Posicion de estocada, rodilla trasera en el piso, empujar cadera hacia adelante" },
      { id: "s2", name: "Cuadriceps de pie", duration: "30 seg x lado", how: "Agarrar tobillo por detras, talon al gluteo, rodillas juntas" },
      { id: "s3", name: "Isquiotibiales", duration: "30 seg x lado", how: "Pierna extendida en banco bajo, inclinar desde la cadera" },
      { id: "s4", name: "Gluteo (figura 4)", duration: "30 seg x lado", how: "Sentado, cruzar tobillo sobre rodilla opuesta, inclinarse adelante" },
      { id: "s5", name: "Pantorrilla en pared", duration: "20 seg x lado", how: "Punta del pie contra la pared, talon en el piso, inclinarse" },
    ],
  },
];
