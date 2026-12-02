const subjects = [
  { name: "Lengua Castellana y Literatura II", short: "Lengua", isbn: "9780190545765", priority: true, guide: "Lengua Castellana y Literatura II.pdf", curriculum: ["Lengua y hablantes", "Comunicación", "Educación literaria"], tags: ["Comentario lingüístico", "Sintaxis", "Semántica", "Literatura"] },
  { name: "Física", short: "Física", isbn: "9788468026787", priority: true, guide: "Física.pdf", curriculum: ["Campo gravitatorio", "Campo electromagnético", "Vibraciones y ondas", "Física moderna"], tags: ["Problemas", "Experimentación", "Fórmulas"] },
  { name: "Historia de España", short: "Historia", isbn: "9788468032245", guide: "Historia de España.pdf", curriculum: ["Sociedades en el tiempo", "Retos del siglo XX", "La España actual"], tags: ["Cronología", "Fuentes", "Ejes temáticos"] },
  { name: "Inglés II", short: "Inglés", isbn: "9789925361373", guide: "Inglés II.pdf", curriculum: ["Comunicación escrita", "Comprensión y producción", "Interculturalidad"], tags: ["Reading", "Writing", "Grammar", "Vocabulary"] },
  { name: "Matemáticas II", short: "Matemáticas", isbn: "9788468295657", guide: "Matemáticas II.pdf", curriculum: ["Sentido numérico y álgebra", "Medida y geometría", "Análisis", "Estocástico"], tags: ["Álgebra", "Análisis", "Geometría", "Probabilidad"] },
  { name: "Tecnología e Ingeniería II", short: "Tecnología", isbn: null, guide: "Tecnología e Ingeniería II.pdf", curriculum: ["Materiales y fabricación", "Sistemas mecánicos", "Sistemas eléctricos y electrónicos", "Sistemas automáticos"], tags: ["Procesos", "Máquinas", "Electricidad", "Control"] },
  { name: "Historia de la Filosofía", short: "Filosofía", isbn: null, guide: "Historia de la Filosofía.pdf", curriculum: ["Antigüedad", "Edad Media y modernidad", "Siglo XIX", "Siglo XX"], tags: ["Autores", "Conceptos", "Comentario de texto", "Comparación"] }
];

const studyTopics = {
  "Lengua Castellana y Literatura II": [
    "Comentario crítico y tesis del texto",
    "Sintaxis y análisis de oraciones",
    "Semántica y formación de palabras",
    "Literatura del siglo XIX",
    "Literatura del siglo XX"
  ],
  "Física": [
    "Campo gravitatorio",
    "Campo eléctrico",
    "Campo magnético",
    "Ondas y sonido",
    "Óptica geométrica",
    "Radiactividad y física moderna"
  ],
  "Historia de España": [
    "Antiguo Régimen y Liberalismo",
    "Construcción del Estado liberal",
    "Restauración",
    "Guerra Civil y franquismo",
    "Transición y democracia"
  ],
  "Inglés II": [
    "Comprensión lectora",
    "Vocabulario y sinónimos",
    "Gramática aplicada",
    "Redacción argumentativa",
    "Redacción de opinión"
  ],
  "Matemáticas II": [
    "Álgebra y sistemas",
    "Matrices y determinantes",
    "Análisis y derivadas",
    "Integrales y áreas",
    "Geometría analítica",
    "Probabilidad y distribución normal"
  ],
  "Tecnología e Ingeniería II": [
    "Materiales y ensayos",
    "Diagramas de fases",
    "Estructuras",
    "Máquinas térmicas",
    "Neumática e hidráulica",
    "Corriente alterna",
    "Electrónica digital"
  ],
  "Historia de la Filosofía": [
    "Presocráticos y sofistas",
    "Platón",
    "Aristóteles",
    "Filosofía medieval",
    "Descartes",
    "Kant",
    "Filosofía del siglo XX"
  ]
};

const examTemplates = {
  "Matemáticas II": {
    duration: 90,
    instructions: "Responde a un máximo de cuatro problemas: el problema obligatorio y uno de cada uno de los tres apartados restantes. Puedes usar calculadora científica no programable.",
    questions: `APARTADO 1: ELIGE UN PROBLEMA (2,5 puntos)

Problema 1A. Álgebra
a) Discute el sistema x+y+z=0; 2ax+y=0; 2x+y+az=0 según los valores de a.
b) Resuelve el sistema para a=1.

Problema 1B. Matrices
Dadas A, B, C y D, calcula X tal que AB+CX=D y determina los determinantes de 4M y (2M)^{-1} si |M|=-3.

APARTADO 2: OBLIGATORIO (2,5 puntos)
Sea f(x)=e^{-x}(x-1). Determina dominio, asíntotas, crecimiento, decrecimiento, extremos y esboza la gráfica. Calcula el área limitada por f y el eje X entre x=1 y x=3.

APARTADO 3: ELIGE UN PROBLEMA (2,5 puntos)
3A. Estudia la posición relativa de dos rectas, calcula el simétrico de un punto respecto de una recta y el plano que contiene a una recta y un punto.
3B. En un paralelogramo, calcula el área, la ecuación general del plano y las coordenadas del vértice D.

APARTADO 4: ELIGE UN PROBLEMA (2,5 puntos)
4A. En una distribución normal, calcula el número de estudiantes que supera una nota y la nota de corte.
4B. Resuelve una situación de probabilidad condicionada mediante una tabla o diagrama de árbol.`,
    solution: "Justifica los criterios utilizados, muestra operaciones no triviales y expresa correctamente las unidades y soluciones. Coherencia y cálculo se puntúan como indica la guía.",
    answerKey: "Álgebra: clasifica el sistema mediante el rango de matriz y coeficientes, luego sustituye a=1 y da la solución compatible. Funciones: deriva y representa extremos, asíntotas y área. Geometría: plantea posición relativa y ecuaciones paramétricas o generales. Probabilidad: utiliza tablas o árboles y comprueba que las probabilidades suman uno."
  },
  "Física": {
    duration: 90,
    instructions: "Responde a dos cuestiones obligatorias y elige una opción en cada uno de los cuatro bloques. Si respondes a ambas opciones de un bloque, solo se corregirá la opción A.",
    questions: `CUESTIONES OBLIGATORIAS
1. Calcula las dimensiones de una magnitud derivada y representa gráficamente el comportamiento de dos variables físicas relacionadas.
2. Explica un principio físico aplicándolo a un proceso real y realiza una interpretación dimensional.

BLOQUE 1 - CAMPO GRAVITORIO
A. El planeta K2-72 tiene 2,21 veces la masa y 1,29 veces el radio de la Tierra. Calcula el peso de una persona de 70 kg en su superficie y la altura a la que el campo vale 0,16 g.
B. Un satélite de 1485 kg tiene una energía mecánica orbital de -4,28·10^10 J. Calcula sus energías cinética y potencial, su velocidad orbital y el radio.

BLOQUE 2 - CAMPO ELECTROMAGNÉTICO
A. Dos cargas de 5 nC están separadas 10 cm. Calcula el campo y el trabajo necesario para llevar otra carga desde el infinito hasta el punto medio.
B. Dos cables paralelos llevan 10 A en el mismo sentido. Calcula el campo magnético a 2 cm del cable más próximo.

BLOQUE 3 - ONDAS Y ÓPTICA
A. Establece la ecuación de una onda a partir de frecuencia, amplitud y velocidad. Calcula el nivel sonoro tras una distancia determinada.
B. Traza e interpreta los rayos formados por una lente y determina el ángulo límite para el paso de luz entre dos medios.

BLOQUE 4 - FÍSICA MODERNA
A. Calcula la vida media y la antigüedad de una muestra mediante desintegración del carbono-14.
B. Compara longitud de onda de de Broglie y calcula la longitud de onda o energía cinética en el efecto fotoeléctrico.`,
    solution: "Desarrolla fórmulas, unidades, vectores y signos. Justifica el trabajo de campo y interpreta los resultados.",
    answerKey: "Gravitación: aplica la ley de fuerza o conservación de energía y conserva las unidades SI. Electromagnetismo: usa superposición y regla de la mano derecha. Ondas: relaciona frecuencia, longitud y velocidad; óptica: aplica trazado de rayos. Física moderna: usa vida media y la constante de desintegración."
  },
  "Tecnología e Ingeniería II": {
    duration: 90,
    instructions: "Responde según las cuatro secciones. Puedes elegir una opción en las secciones 2, 3 y 4. Presenta cálculos, esquemas y unidades.",
    questions: `SECCIÓN 1 - MATERIALES Y FABRICACIÓN (OBLIGATORIA)
Interpreta una curva esfuerzo-deformación, identifica zonas y calcula esfuerzo máximo. Explica estructura cristalina, ensayos y tratamientos superficiales.

SECCIÓN 2 - SISTEMAS MECÁNICOS (ELIGE UNA OPCIÓN)
A. Calcula reacciones y tensiones en una estructura formada por barras. Comprueba estabilidad y selecciona un perfil.
B. Analiza una máquina térmica: rendimiento, COP o trabajo útil.

SECCIÓN 3 - SISTEMAS ELÉCTRICOS Y ELECTRÓNICOS
A. Resuelve un circuito de corriente alterna monofásico y calcula potencia activa, reactiva y aparente.
B. Diseña un circuito combinacional mediante tabla de verdad y puerta lógica simplificada.

SECCIÓN 4 - SISTEMAS AUTOMÁTICOS
Interpreta un sistema neumático o hidráulico. Calcula la fuerza y el caudal, identifica componentes y representa el esquema de control.`,
    solution: "Incluye datos, hipótesis, leyes aplicadas, cálculos, esquema y conclusión dimensionalmente consistente.",
    answerKey: "Materiales: interpreta la curva esfuerzo-deformación y el diagrama de fases. Mecánica: equilibra fuerzas y verifica tensiones. Máquinas térmicas: distingue rendimiento y COP. Electricidad: resuelve impedancias y potencias. Electrónica: obtiene expresiones simplificadas. Sistemas automáticos: identifica componentes y calcula caudal o fuerza."
  },
  "Historia de España": {
    duration: 90,
    instructions: "Apartado A: respuestas breves. Apartado B: comenta una fuente. Apartado C: desarrolla una temática. Utiliza fechas, personajes y localización.",
    questions: `APARTADO A - CUESTIONES BREVES (4 puntos)
1. Define cuatro términos: Concilios de Toledo, Comunidades de Castilla, Desamortización, Clara Campoamor y Carrero Blanco.
2. Ordena: Carlos María Isidro, Batalla de las Navas de Tolosa, Dolores Ibárruri y Paz de Westfalia.
3. Desarrolla brevemente: la romanización en la configuración de España o la Ilustración y el Despotismo Ilustrado.

APARTADO B - FUENTE HISTÓRICA (3 puntos)
Comenta una fuente sobre la expansión medieval o la industrialización contemporánea:
a) Identifica naturaleza, ámbito geográfico y cronología.
b) Explica las ideas principales y las consecuencias sociales o políticas.

APARTADO C - TEMA LARGO (3 puntos)
Elige: la construcción de la monarquía hispánica y los Reyes Católicos; o la Guerra Civil y la dictadura franquista.`,
    solution: "Criterios: precisión cronológica y geográfica, análisis de causas y consecuencias, uso correcto de fuentes y claridad expositiva.",
    answerKey: "Cuestiones: define con precisión y ordena por fecha. Fuente: identifica naturaleza, autoría, contexto, ideas y consecuencias. Tema largo: inicia con contexto, desarrolla causas y hechos en orden cronológico, analiza consecuencias y concluye."
  },
  "Historia de la Filosofía": {
    duration: 90,
    instructions: "Realiza el comentario de texto y responde tres preguntas. Identifica tesis, conceptos, estructura y relación con el autor.",
    questions: `APARTADO A - COMENTARIO DE TEXTO (4 puntos)
Lee un fragmento de Platón sobre el conocimiento y la realidad.
a) Resume el sentido global y identifica las ideas principales.
b) Analiza los conceptos centrales y su argumento.
c) Relaciona el texto con la teoría filosófica del autor.
d) Valora la vigencia del problema planteado.

APARTADO B - PREGUNTAS (6 puntos)
1. Explica la concepción dualista del ser humano en Platón.
2. Compara la ética aristotélica con la de Platón.
3. Relaciona fe y razón en Tomás de Aquino o en Guillermo de Ockham.`,
    solution: "Demuestra comprensión del texto, rigor argumentativo, contexto histórico y comparación con la doctrina del autor.",
    answerKey: "Texto: distingue tesis, conclusión y estructura argumentativa. Platón: relaciona dualismo, conocimiento y política. Aristóteles: compara realidad, ética y finalidad con Platón. Medieval: explica fe y razón y sitúa las pruebas de Tomás o el nominalismo."
  },
  "Lengua Castellana y Literatura II": {
    duration: 90,
    instructions: "Responde a los tres bloques. Justifica todas las respuestas con referencias al texto y emplea terminología gramatical adecuada.",
    questions: `BLOQUE 1 - COMENTARIO LINGÜÍSTICO (4 puntos)
Texto periodístico sobre consumo y redes sociales.
1. Resume indicando tema, tesis e ideas principales.
2. Realiza un comentario crítico y explica un argumento con su función.
3. Identifica y analiza uno de estos recursos formales: paralelismo, metáfora, contraposición o hipérbole.

BLOQUE 2 - CUESTIONES DE LENGUA (3 puntos)
1. Analiza sintácticamente una oración compuesta.
2. Elige una opción:
   a) Explica significado, dos sinónimos y dos antónimos de dos palabras.
   b) Analiza morfológicamente dos palabras.

BLOQUE 3 - COMENTARIO LITERARIO (3 puntos)
Comenta un fragmento de una obra recomendada:
a) Señala argumento, tema y estructura.
b) Relaciona características formales con el autor y el movimiento literario.`,
    solution: "Se valoran comprensión, crítica argumentada, análisis gramatical, precisión léxica y conocimiento literario.",
    answerKey: "Resumen: distingue tema de tesis y selecciona ideas principales. Argumentación: identifica premisas y función. Sintaxis y morfología: aplica categorías y funciones. Literatura: relaciona tema, argumento y rasgos formales con autor y movimiento."
  },
  "Inglés II": {
    duration: 90,
    instructions: "Read the text carefully. Answer all comprehension activities and write a composition of 120-150 words.",
    questions: `TEXT - ANXIETY DREAMS
Read a text about the function of anxiety dreams and answer:

1. TRUE/FALSE: Justify each answer with words or sentences from the text (2 points).
2. ANSWER WITH OWN WORDS: main theme of Zadra's dream; aim of Arnulf's study (2 points).
3. VOCABULARY: find one word for "examinees" and synonyms for "coast", "states" and "before" (1.5 points).
4. MULTIPLE CHOICE: work place of Zadra, unusual dream object and theory supported by Arnulf (1.5 points).

COMPOSITION - CHOOSE ONE (120-150 words, 3 points)
A. What situations might cause anxiety dreams?
B. Advantages and disadvantages of tourism in a big city.
C. Describe one way in which a personal experience changed your opinion.`,
    solution: "Use information without copying; 120-150 words; assess coherence, grammar, vocabulary and register.",
    answerKey: "Justify True/False with exact text evidence. Answer in your own words and use text vocabulary only as support. Vocabulary: distinguish shore/coast, says/states and preceding/before as appropriate. Composition: 120-150 words, clear thesis, reasons and conclusion."
  }
};

const practiceQuestionBanks = {
  "Lengua Castellana y Literatura II": [
    ["¿Qué función del lenguaje predomina en un texto expositivo?", ["Informativa", "Apelativa", "Fática", "Metalingüística"], 0],
    ["¿Qué recurso consiste en repetir una estructura sintáctica?", ["Metáfora", "Paralelismo", "Hipérbole", "Anáfora fonética"], 1],
    ["¿Qué género literario desarrolla principalmente una tesis?", ["Ensayo", "Tragedia", "Épica", "Soneto"], 0],
    ["¿Qué procedimiento aporta cohesión mediante sinónimos?", ["Sustitución léxica", "Elipsis gráfica", "Deixis espacial", "Rima"], 0],
    ["¿Cómo se denomina la relación entre palabras de significado opuesto?", ["Antonimia", "Hiponimia", "Homonimia", "Paronimia"], 0]
  ],
  "Física": [
    ["¿Qué magnitud mide la variación de posición por unidad de tiempo?", ["Aceleración", "Velocidad", "Fuerza", "Trabajo"], 1],
    ["¿Qué relación describe el campo gravitatorio?", ["Ley de Coulomb", "Ley de Ohm", "Ley de gravitación universal", "Principio de Pascal"], 2],
    ["¿Qué describe la longitud de onda?", ["Distancia entre máximos consecutivos", "Carga eléctrica", "Potencial eléctrico", "Amplitud térmica"], 0],
    ["¿Qué unidad se usa para medir el potencial eléctrico?", ["Newton", "Voltio", "Tesla", "Weber"], 1],
    ["¿Qué fenómeno explica el efecto fotoeléctrico?", ["Naturaleza ondulatoria exclusiva", "Cuantización de la energía", "Equilibrio térmico", "Refracción"], 1]
  ],
  "Historia de España": [
    ["¿Qué documento fue aprobado en 1812?", ["Constitución de Cádiz", "Constitución de 1978", "Pactos de Moncloa", "Manifiesto de Sandhurst"], 0],
    ["¿Qué hecho inició la Guerra Civil española?", ["Golpe de Estado de julio de 1936", "Desastre de Annual", "Revolución de 1868", "Batalla de Almansa"], 0],
    ["¿Qué institución se creó con la restauración borbónica?", ["Dictadura de Primo de Rivera", "Comunidad de Estados", "Monarquía constitucional", "República federal"], 2],
    ["¿Qué conflicto tuvo lugar en el reinado de Felipe II?", ["Guerra de Sucesión", "Armada Invencible", "Paz de Utrecht", "Guerra de Independencia"], 1],
    ["¿Qué norma constituye el fundamento del sistema democrático actual?", ["Estatuto de Bayona", "Constitución de 1978", "Concordato de 1851", "Decreto de Nueva Planta"], 1]
  ],
  "Inglés II": [
    ["Which connector introduces a contrast?", ["However", "Moreover", "Therefore", "For example"], 0],
    ["Which expression gives a personal opinion?", ["In my opinion", "Once upon a time", "In the meantime", "As soon as"], 0],
    ["Which word means the opposite of 'before'?", ["After", "Along", "Below", "Beside"], 0],
    ["Which tense describes an action completed in the past?", ["Present perfect", "Future continuous", "Past perfect", "Present continuous"], 2],
    ["Which type of text presents reasons for and against?", ["Narrative", "Argumentative", "Poetic", "Procedural"], 1]
  ],
  "Matemáticas II": [
    ["¿Qué método estudia el rango de un sistema lineal?", ["Gauss", "Bisección", "Monte Carlo", "Euler"], 0],
    ["¿Qué indica el signo positivo de la derivada?", ["Función creciente", "Función decreciente", "Asíntota vertical", "Probabilidad cero"], 0],
    ["¿Qué representa una integral definida?", ["Un área con signo", "Una matriz inversa", "Una recta normal", "Una permutación"], 0],
    ["¿Qué operación conserva el área del paralelogramo mediante un producto?", ["Producto vectorial", "Producto escalar", "División matricial", "Suma lineal"], 0],
    ["¿Qué distribución describe variables continuas simétricas?", ["Normal", "Binomial", "Uniforme discreta", "Poisson"], 0]
  ],
  "Tecnología e Ingeniería II": [
    ["¿Qué ensayo mide resistencia a tracción?", ["Ensayo de tracción", "Ensayo visual", "Termografía", "Muestreo acústico"], 0],
    ["¿Qué componente controla presión y caudal neumático?", ["Válvula", "Diodo", "Resistor", "Alternador"], 0],
    ["¿Qué magnitud representa la potencia reactiva?", ["Var", "Newton", "Lux", "Pascal"], 0],
    ["¿Qué señal tiene dos estados discretos?", ["Digital", "Sinusoidal continua", "Aleatoria térmica", "Analógica"], 0],
    ["¿Qué diagrama representa equilibrio de fases?", ["Diagrama de equilibrio", "Diagrama UML", "Carta de Gantt", "Mapa de Karnaugh"], 0]
  ],
  "Historia de la Filosofía": [
    ["¿Qué autor formuló el imperativo categórico?", ["Kant", "Hume", "Descartes", "Aristóteles"], 0],
    ["¿Qué concepto platónico explica las ideas universales?", ["Mundo inteligible", "Cogito", "Empirismo", "Voluntad de poder"], 0],
    ["¿Qué autor defendió el método de duda metódica?", ["Descartes", "Sócrates", "Ockham", "Nietzsche"], 0],
    ["¿Qué pretende demostrar Tomás de Aquino?", ["Las vías de Dios", "La nada absoluta", "El método dialéctico de Hegel", "La falacia naturalista"], 0],
    ["¿Qué corriente relaciona conocimiento con experiencia sensible?", ["Empirismo", "Racionalismo", "Estoicismo", "Idealismo absoluto"], 0]
  ]
};

const storageKey = "pau-salamanca-progress";
let progress = JSON.parse(localStorage.getItem(storageKey) || "{}");
const partialsKey = "pau-salamanca-partials";
let partials = JSON.parse(localStorage.getItem(partialsKey) || "[]");
const studySessionsKey = "pau-salamanca-study-sessions";
let studySessions = JSON.parse(localStorage.getItem(studySessionsKey) || "[]");
let generatedStudySession = null;
let questionIndex = 0;
let practiceActive = false;
let timerId = null;
let secondsLeft = 600;
let practiceQuestions = [];
let practiceScore = 0;

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderPlan() {
  const root = document.getElementById("week-plan");
  if (!studySessions.length) {
    root.innerHTML = '<p class="empty-state">Todavía no hay sesiones guardadas. Elige una asignatura y un tema para comenzar.</p>';
  } else {
    root.innerHTML = studySessions.map((session, index) => `
      <article class="saved-session ${session.completed ? "completed" : ""}">
        <label>
          <input type="checkbox" class="study-complete" data-index="${index}" ${session.completed ? "checked" : ""}>
          <strong>${escapeHtml(session.subject)}</strong>
        </label>
        <p>${escapeHtml(session.topic)} · ${session.duration} minutos</p>
        <button class="button secondary view-study" data-index="${index}">Ver sesión</button>
        <button class="button secondary delete-study" data-index="${index}">Eliminar</button>
      </article>
    `).join("");
  }
  root.querySelectorAll(".study-complete").forEach(field => {
    field.addEventListener("change", () => {
      studySessions[Number(field.dataset.index)].completed = field.checked;
      localStorage.setItem(studySessionsKey, JSON.stringify(studySessions));
      renderPlan();
    });
  });
  root.querySelectorAll(".view-study").forEach(button => {
    button.addEventListener("click", () => previewStudySession(studySessions[Number(button.dataset.index)]));
  });
  root.querySelectorAll(".delete-study").forEach(button => {
    button.addEventListener("click", () => {
      studySessions.splice(Number(button.dataset.index), 1);
      localStorage.setItem(studySessionsKey, JSON.stringify(studySessions));
      renderPlan();
    });
  });
  renderSummary();
}

function renderSummary() {
  const completed = studySessions.filter(session => session.completed).length;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("saved-count").textContent = studySessions.length;
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generatePracticeQuestions(subject, count) {
  const bank = practiceQuestionBanks[subject] || [];
  if (!bank.length) return [];
  const variants = [];
  const repetitions = Math.ceil(count / bank.length);

  for (let repetition = 0; repetition < repetitions; repetition++) {
    shuffle(bank).forEach((item, index) => {
      const title = repetition === 0
        ? item[0]
        : repetition === 1
          ? `Aplicación: ${item[0]}`
          : `Repaso final: ${item[0]}`;
      const answerEntries = item[1].map((answer, answerIndex) => ({ answer, correct: answerIndex === item[2] }));
      const shuffledAnswers = shuffle(answerEntries);
      variants.push({
        title,
        answers: shuffledAnswers.map(entry => entry.answer),
        correct: shuffledAnswers.findIndex(entry => entry.correct)
      });
    });
  }

  return shuffle(variants).slice(0, count);
}

function initializeStudyGenerator() {
  const subjectSelect = document.getElementById("study-subject");
  if (!subjectSelect) return;
  subjectSelect.innerHTML = subjects.map(subject =>
    `<option value="${escapeHtml(subject.name)}">${escapeHtml(subject.name)}</option>`
  ).join("");
  subjectSelect.onchange = updateStudyTopics;
  updateStudyTopics();
}

function updateStudyTopics() {
  const subjectSelect = document.getElementById("study-subject");
  const topicSelect = document.getElementById("study-topic");
  if (!subjectSelect || !topicSelect) return;
  const subject = subjectSelect.value;
  const topics = studyTopics[subject] || subjects.find(item => item.name === subject)?.curriculum || [];
  topicSelect.innerHTML = topics
    .map(topic => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`).join("");
}

function generateStudySession(subject, topic, duration) {
  const subjectData = subjects.find(item => item.name === subject);
  const officialTemplate = examTemplates[subject];
  return {
    subject,
    topic,
    duration,
    completed: false,
    syllabus: [
      `Conceptos básicos y vocabulario específico de ${topic}.`,
      `Relación de ${topic} con los contenidos oficiales: ${subjectData?.curriculum.join(", ") || "temario oficial"}.`,
      "Causas, desarrollo, procedimientos o argumentos exigidos por la materia.",
      "Errores frecuentes y conexiones con otros temas.",
      officialTemplate ? `Estructura de examen: ${officialTemplate.instructions}` : "Criterios de corrección de la guía oficial."
    ],
    questions: [
      `Explica con tus propias palabras los conceptos fundamentales de ${topic}.`,
      `Desarrolla un esquema de ${topic} incluyendo una definición, ideas principales y ejemplos.`,
      `¿Qué procedimiento, argumento o fuente sería necesario utilizar en un ejercicio oficial sobre ${topic}?`,
      `Resuelve o comenta una pregunta breve de examen relacionada con ${topic}.`,
      `Explica tres errores frecuentes al trabajar este tema y cómo evitarlos.`
    ],
    exercises: [
      `Ejercicio guiado: realiza un esquema completo de ${topic}.`,
      `Ejercicio cronometrado: desarrolla una respuesta breve en ${Math.max(5, Math.floor(duration / 6))} minutos.`,
      `Ejercicio de examen: contesta una cuestión o problema siguiendo la estructura oficial.`,
      `Corrección: compara tu respuesta con la guía y anota dos mejoras concretas.`
    ],
    solutions: [
      `Respuesta modelo: comienza con una definición precisa de ${topic}, después desarrolla los conceptos centrales en orden lógico y finaliza con su aplicación o consecuencia.`,
      `Esquema esperado: introducción o definición; ideas principales; desarrollo y relaciones; ejemplo, dato o procedente; conclusión breve.`,
      `Argumentación válida: identifica el contenido oficial, explica el procedimiento o causa, usa vocabulario específico y conecta el tema con al menos otro tema de la asignatura.`,
      `Pautas de corrección: el resultado debe ser coherente, estar justificado y demostrar la comprensión de ${topic}; no basta con enumerar conceptos sin relacionarlos.`,
      `Errores a evitar: confundir conceptos similares, omitir justificaciones, mezclar fechas o autores, olvidar unidades y no responder exactamente a la pregunta planteada.`
    ]
  };
}

function previewStudySession(session) {
  generatedStudySession = session;
  const preview = document.getElementById("study-preview");
  preview.hidden = false;
  preview.innerHTML = `
    <p class="eyebrow">${escapeHtml(session.subject)} · ${session.duration} minutos</p>
    <h3>${escapeHtml(session.topic)}</h3>
    <h4>Temario</h4>
    <ul>${session.syllabus.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <h4>Preguntas</h4>
    <ol>${session.questions.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    <h4>Ejercicios</h4>
    <ul>${session.exercises.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <details class="solution-details">
      <summary>Ver soluciones y pautas de corrección</summary>
      <ol>${session.solutions.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </details>
  `;
  document.getElementById("print-study").disabled = false;
  preview.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("generate-study").addEventListener("click", () => {
  const subject = document.getElementById("study-subject").value;
  const topic = document.getElementById("study-topic").value;
  const duration = Number(document.getElementById("study-duration").value);
  const session = generateStudySession(subject, topic, duration);
  studySessions.unshift(session);
  localStorage.setItem(studySessionsKey, JSON.stringify(studySessions));
  previewStudySession(session);
  renderPlan();
});
document.getElementById("print-study").addEventListener("click", () => {
  if (!generatedStudySession) return;
  const session = generatedStudySession;
  const printSheet = document.createElement("section");
  printSheet.className = "print-sheet";
  printSheet.innerHTML = `
    <h1>${escapeHtml(session.subject)}</h1>
    <h2>${escapeHtml(session.topic)} · ${session.duration} minutos</h2>
    <h3>Temario</h3><ul>${session.syllabus.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <h3>Preguntas</h3><ol>${session.questions.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    <h3>Ejercicios</h3><ul>${session.exercises.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <div class="solutions-print">
      <h3>Soluciones y pautas de corrección</h3>
      <ol>${session.solutions.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </div>
  `;
  document.body.appendChild(printSheet);
  window.print();
  printSheet.remove();
});

function renderSubjects() {
  document.getElementById("subject-grid").innerHTML = subjects.map(subject => `
    <article class="subject-card ${subject.priority ? "priority" : ""}">
      <h3>${subject.name}</h3>
      ${subject.isbn ? `<p><strong>ISBN:</strong> ${subject.isbn}</p>` : `<p><strong>Temario basado en la guía oficial</strong></p>`}
      <details class="curriculum-details">
        <summary>Contenidos exigidos</summary>
        <ul>${subject.curriculum.map(topic => `<li>${topic}</li>`).join("")}</ul>
      </details>
      ${subject.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
      ${subject.guide ? `<p><a class="guide-link" href="docs/guias-2026-2027/${encodeURIComponent(subject.guide)}" target="_blank" rel="noopener">Abrir guía de calificación 2026/2027</a></p>` : ""}
    </article>
  `).join("");
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewName));
  document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.view === viewName));
  history.replaceState(null, "", `#${viewName}`);
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

document.getElementById("reset-plan").addEventListener("click", () => {
  if (confirm("¿Eliminar todas las sesiones de estudio guardadas?")) {
    studySessions = [];
    localStorage.setItem(studySessionsKey, JSON.stringify(studySessions));
    document.getElementById("study-preview").hidden = true;
    document.getElementById("print-study").disabled = true;
    generatedStudySession = null;
    renderPlan();
  }
});

function renderQuestion() {
  const question = practiceQuestions[questionIndex];
  if (!question) return;
  document.getElementById("question-number").textContent = `Pregunta ${questionIndex + 1} de ${practiceQuestions.length}`;
  document.getElementById("question-title").textContent = question.title;
  document.getElementById("answers").innerHTML = question.answers.map((answer, index) =>
    `<button class="answer" data-index="${index}">${answer}</button>`
  ).join("");
  document.getElementById("feedback").textContent = "";
  document.getElementById("next-question").disabled = true;

  document.querySelectorAll(".answer").forEach(answer => {
    answer.addEventListener("click", () => {
      if (!practiceActive) return;
      document.querySelectorAll(".answer").forEach(button => button.classList.remove("selected"));
      answer.classList.add("selected");
      const chosen = Number(answer.dataset.index);
      const correct = chosen === question.correct;
      answer.classList.add(correct ? "correct" : "incorrect");
      if (!correct) document.querySelectorAll(".answer")[question.correct].classList.add("correct");
      if (correct) practiceScore++;
      document.getElementById("feedback").textContent = correct
        ? "Correcto."
        : `Incorrecto. Respuesta correcta: ${question.answers[question.correct]}.`;
      document.getElementById("next-question").disabled = false;
      document.querySelectorAll(".answer").forEach(button => button.disabled = true);
    });
  });
}

function startTimer() {
  clearInterval(timerId);
  secondsLeft = 600;
  timerId = setInterval(() => {
    secondsLeft--;
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, "0");
    document.getElementById("timer").textContent = `${minutes}:${seconds}`;
    if (secondsLeft <= 0) {
      clearInterval(timerId);
      practiceActive = false;
      document.getElementById("feedback").textContent = "Tiempo finalizado.";
    }
  }, 1000);
}

document.getElementById("start-practice").addEventListener("click", () => {
  practiceQuestions = generatePracticeQuestions(
    document.getElementById("practice-subject").value,
    Number(document.getElementById("practice-count").value)
  );
  questionIndex = 0;
  practiceScore = 0;
  practiceActive = true;
  renderQuestion();
  startTimer();
  document.getElementById("start-practice").textContent = "Reiniciar simulacro";
});

document.getElementById("next-question").addEventListener("click", () => {
  if (questionIndex < practiceQuestions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    practiceActive = false;
    clearInterval(timerId);
    document.getElementById("feedback").textContent =
      `Simulacro completado: ${practiceScore} respuestas correctas de ${practiceQuestions.length}.`;
    document.getElementById("next-question").disabled = true;
  }
});

function updateCountdown() {
  const now = new Date();
  const examDate = new Date(2027, 5, 1, 9, 0, 0);
  const days = Math.max(0, Math.ceil((examDate - now) / 86400000));
  document.getElementById("countdown").textContent = `Convocatoria ordinaria: 1 de junio de 2027 · ${days} días para preparar`;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function savePartials() {
  localStorage.setItem(partialsKey, JSON.stringify(partials));
}

function formatExamDate(value) {
  if (!value) return "Fecha por determinar";
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(new Date(`${value}T12:00:00`));
}

function renderPartials() {
  const root = document.getElementById("partial-list");
  if (!partials.length) {
    root.innerHTML = '<p class="empty-state">Todavía no hay parciales. Crea uno cuando tengas la fecha y el temario.</p>';
    return;
  }

  root.innerHTML = partials.map((exam, index) => `
    <article class="exam-card">
      <header>
        <div>
          <p class="eyebrow">${escapeHtml(exam.subject)}</p>
          <h3>${escapeHtml(exam.title)}</h3>
        </div>
        <strong>${formatExamDate(exam.date)}</strong>
      </header>
      <p><strong>Duración:</strong> ${Number(exam.duration) || 90} minutos</p>
      <p><strong>Temario:</strong> ${escapeHtml(exam.topics) || "Por añadir"}</p>
      ${exam.solution ? `<details class="solution-details"><summary>Ver soluciones y criterios</summary><p>${escapeHtml(exam.solution)}</p></details>` : ""}
      <div class="exam-actions">
        <button class="button print-exam" data-index="${index}">Imprimir examen</button>
        ${exam.solution ? `<button class="button secondary print-solution" data-index="${index}">Imprimir soluciones</button>` : ""}
        <button class="button secondary delete-exam" data-index="${index}">Eliminar</button>
      </div>
      <div class="evaluation">
        <label>Puntuación
          <input class="exam-score" data-index="${index}" type="number" min="0" max="10" step="0.1" value="${escapeHtml(exam.score)}" placeholder="0-10">
        </label>
        <label>Corrección
          <textarea class="exam-correction" data-index="${index}" rows="3" placeholder="Anota aciertos y aspectos corregidos">${escapeHtml(exam.correction)}</textarea>
        </label>
        <label class="wide">Errores y siguiente mejora
          <textarea class="exam-errors" data-index="${index}" rows="3" placeholder="Conceptos, procedimiento, tiempo, expresión o fallos detectados">${escapeHtml(exam.errors)}</textarea>
        </label>
        <label class="wide">Plan de mejora
          <textarea class="exam-improvement" data-index="${index}" rows="3" placeholder="Acciones concretas para la próxima sesión">${escapeHtml(exam.improvement)}</textarea>
        </label>
      </div>
    </article>
  `).join("");

  root.querySelectorAll(".print-exam").forEach(button => {
    button.addEventListener("click", () => printExam(Number(button.dataset.index)));
  });
  root.querySelectorAll(".print-solution").forEach(button => {
    button.addEventListener("click", () => printExamSolution(Number(button.dataset.index)));
  });
  root.querySelectorAll(".delete-exam").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("¿Eliminar este examen y su corrección?")) return;
      partials.splice(Number(button.dataset.index), 1);
      savePartials();
      renderPartials();
    });
  });

  const evaluationFields = [
    ["exam-score", "score"],
    ["exam-correction", "correction"],
    ["exam-errors", "errors"],
    ["exam-improvement", "improvement"]
  ];
  evaluationFields.forEach(([className, property]) => {
    root.querySelectorAll(`.${className}`).forEach(field => {
      field.addEventListener("change", () => {
        partials[Number(field.dataset.index)][property] = field.value;
        savePartials();
      });
    });
  });
}

function printExam(index) {
  const exam = partials[index];
  if (!exam) return;
  const printSheet = document.createElement("section");
  printSheet.className = "print-sheet";
  printSheet.innerHTML = `
    <h1>${escapeHtml(exam.subject)}</h1>
    <h2>${escapeHtml(exam.title)}</h2>
    <p><strong>Fecha:</strong> __________ &nbsp;&nbsp; <strong>Duración:</strong> ${Number(exam.duration) || 90} minutos</p>
    <p><strong>Temario:</strong> ${escapeHtml(exam.topics) || "Por determinar"}</p>
    <p>${escapeHtml(exam.instructions)}</p>
    <pre>${escapeHtml(exam.questions) || "Enunciado por añadir."}</pre>
  `;
  document.body.appendChild(printSheet);
  window.print();
  printSheet.remove();
}

function printExamSolution(index) {
  const exam = partials[index];
  if (!exam) return;
  const printSheet = document.createElement("section");
  printSheet.className = "print-sheet";
  printSheet.innerHTML = `
    <h1>Solución y criterios · ${escapeHtml(exam.subject)}</h1>
    <h2>${escapeHtml(exam.title)}</h2>
    <h3>Pautas de resolución</h3>
    <p>${escapeHtml(exam.instructions)}</p>
    <h3>Solución esperada</h3>
    <pre>${escapeHtml(exam.solution) || "Solución por completar."}</pre>
  `;
  document.body.appendChild(printSheet);
  window.print();
  printSheet.remove();
}

let generatedExam = null;

function getOfficialTemplate(subject) {
  return examTemplates[subject] || null;
}

function generatePrintableExam(subject, duration) {
  const template = getOfficialTemplate(subject);
  if (!template) return null;
  return {
    title: `Modelo oficial de práctica · ${subject}`,
    subject,
    duration: duration || template.duration,
    instructions: template.instructions,
    questions: template.questions,
    solution: template.solution,
    answerKey: template.answerKey
  };
}

function previewGeneratedExam(exam) {
  const preview = document.getElementById("exam-preview");
  preview.hidden = false;
  preview.innerHTML = `
    <p class="eyebrow">${escapeHtml(exam.subject)}</p>
    <h3>${escapeHtml(exam.title)}</h3>
    <p><strong>Duración:</strong> ${exam.duration} minutos</p>
    <p>${escapeHtml(exam.instructions)}</p>
    <pre>${escapeHtml(exam.questions)}</pre>
    <details class="solution-details">
      <summary>Ver solución y criterios</summary>
      <p>${escapeHtml(exam.answerKey)}</p>
      <p><strong>Criterios:</strong> ${escapeHtml(exam.solution)}</p>
    </details>
  `;
}

function printSheetForExam(exam) {
  const printSheet = document.createElement("section");
  printSheet.className = "print-sheet";
  printSheet.innerHTML = `
    <h1>${escapeHtml(exam.subject)}</h1>
    <h2>${escapeHtml(exam.title)}</h2>
    <p><strong>Nombre:</strong> __________________________ &nbsp;&nbsp; <strong>Fecha:</strong> __________</p>
    <p><strong>Duración:</strong> ${Number(exam.duration) || 90} minutos</p>
    <p>${escapeHtml(exam.instructions)}</p>
    <pre>${escapeHtml(exam.questions)}</pre>
  `;
  document.body.appendChild(printSheet);
  window.print();
  printSheet.remove();
}

function printSheetForExamSolution(exam) {
  const printSheet = document.createElement("section");
  printSheet.className = "print-sheet";
  printSheet.innerHTML = `
    <h1>Soluciones y criterios · ${escapeHtml(exam.subject)}</h1>
    <h2>${escapeHtml(exam.title)}</h2>
    <h3>Solución orientativa</h3>
    <p>${escapeHtml(exam.answerKey || exam.solution)}</p>
    <h3>Criterios de corrección</h3>
    <p>${escapeHtml(exam.solution)}</p>
  `;
  document.body.appendChild(printSheet);
  window.print();
  printSheet.remove();
}

document.getElementById("generate-exam").addEventListener("click", () => {
  const subject = document.getElementById("exam-subject").value;
  const duration = Number(document.getElementById("exam-duration").value);
  generatedExam = generatePrintableExam(subject, duration);
  if (!generatedExam) return;
  previewGeneratedExam(generatedExam);
  document.getElementById("print-generated-exam").disabled = false;
  document.getElementById("print-generated-solution").disabled = false;
});

document.getElementById("print-generated-exam").addEventListener("click", () => {
  if (generatedExam) printSheetForExam(generatedExam);
});

document.getElementById("print-generated-solution").addEventListener("click", () => {
  if (generatedExam) printSheetForExamSolution(generatedExam);
});

document.getElementById("fill-official-template").addEventListener("click", () => {
  const form = document.getElementById("partial-form");
  const subject = form.elements.subject.value;
  if (!subject) {
    alert("Selecciona primero una asignatura.");
    return;
  }
  const template = getOfficialTemplate(subject);
  if (!template) {
    alert("No hay todavía un modelo cargado para esta asignatura.");
    return;
  }
  form.elements.title.value = `Modelo oficial de práctica · ${subject}`;
  form.elements.duration.value = template.duration;
  form.elements.topics.value = subjects.find(item => item.name === subject)?.curriculum.join("; ") || "";
  form.elements.instructions.value = template.instructions;
  form.elements.questions.value = template.questions;
  form.elements.solution.value = `${template.answerKey}\n\nCriterios: ${template.solution}`;
  form.scrollIntoView({ behavior: "smooth" });
});

function renderPartialTopics(subjectName) {
  const root = document.getElementById("partial-topic-options");
  if (!root) return;
  const topics = studyTopics[subjectName] || [];
  root.innerHTML = topics.length
    ? topics.map((topic, index) => `
        <label class="topic-option">
          <input type="checkbox" name="partial-topic" value="${escapeHtml(topic)}" ${index < 2 ? "checked" : ""}>
          <span>${escapeHtml(topic)}</span>
        </label>
      `).join("")
    : '<p class="empty-topic">Selecciona una asignatura para mostrar sus temas.</p>';
  updateSelectedPartialTopics();
}

function getSelectedPartialTopics() {
  return [...document.querySelectorAll('#partial-topic-options input[name="partial-topic"]:checked')]
    .map(input => input.value);
}

function updateSelectedPartialTopics() {
  const form = document.getElementById("partial-form");
  if (!form) return;
  form.elements.topics.value = getSelectedPartialTopics().join("; ");
}

function generatePartialExam(subjectName, selectedTopics) {
  const template = getOfficialTemplate(subjectName);
  if (!template) return null;
  const topicsText = selectedTopics.join(", ");
  const questions = selectedTopics.map((topic, index) =>
    `Pregunta ${index + 1}. Desarrolla ${topic} en relación con los contenidos exigidos. Incluye: a) conceptos fundamentales; b) procedimiento o argumentación necesaria; c) un ejemplo, fuente o aplicación. (${2 + (index % 2)} puntos)`
  ).join("\n\n");

  const solutions = selectedTopics.map((topic, index) =>
    `${index + 1}. ${topic}: define con precisión los conceptos, desarrolla causas o procedimiento en orden lógico, relaciona el tema con la materia y finaliza con una conclusión o aplicación coherente.`
  ).join("\n");

  return {
    title: `Parcial de ${selectedTopics.join(" · ")}`,
    duration: template.duration,
    instructions: `Responde a las preguntas de ${topicsText}. ${template.instructions}`,
    questions,
    solution: `${solutions}\n\nSolución de referencia: ${template.answerKey}\n\nCriterios: ${template.solution}`
  };
}

const partialSubjectSelect = document.querySelector('#partial-form select[name="subject"]');
if (partialSubjectSelect) {
  partialSubjectSelect.addEventListener("change", () => {
    renderPartialTopics(partialSubjectSelect.value);
  });
}

document.getElementById("partial-topic-options").addEventListener("change", updateSelectedPartialTopics);

document.getElementById("generate-partial").addEventListener("click", () => {
  const form = document.getElementById("partial-form");
  const subjectName = form.elements.subject.value;
  const selectedTopics = getSelectedPartialTopics();
  if (!subjectName) {
    alert("Selecciona primero una asignatura.");
    return;
  }
  if (!selectedTopics.length) {
    alert("Selecciona al menos un tema.");
    return;
  }
  const generated = generatePartialExam(subjectName, selectedTopics);
  if (!generated) {
    alert("No hay una plantilla disponible para esta asignatura.");
    return;
  }
  form.elements.title.value = generated.title;
  form.elements.duration.value = generated.duration;
  form.elements.instructions.value = generated.instructions;
  form.elements.questions.value = generated.questions;
  form.elements.solution.value = generated.solution;
  form.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("new-partial").addEventListener("click", () => {
  document.getElementById("partial-form").hidden = false;
  document.getElementById("partial-form").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cancel-partial").addEventListener("click", () => {
  document.getElementById("partial-form").reset();
  document.getElementById("partial-form").hidden = true;
});

document.getElementById("partial-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  partials.push({
    title: data.get("title"),
    subject: data.get("subject"),
    date: data.get("date"),
    duration: data.get("duration"),
    topics: data.get("topics"),
    instructions: data.get("instructions"),
    questions: data.get("questions"),
    solution: data.get("solution"),
    score: "",
    correction: "",
    errors: "",
    improvement: ""
  });
  savePartials();
  event.currentTarget.reset();
  event.currentTarget.hidden = true;
  renderPartials();
});

renderPlan();
initializeStudyGenerator();
renderSubjects();
renderQuestion();
renderPartials();
updateCountdown();
renderPartialTopics("");

const initialView = location.hash.replace("#", "");
if (document.getElementById(initialView)) switchView(initialView);
