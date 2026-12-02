const subjects = [
  { name: "Lengua Castellana y Literatura II", short: "Lengua", isbn: "9780190545765", priority: true, tags: ["Comentario", "Sintaxis", "Literatura"] },
  { name: "Física", short: "Física", isbn: "9788468026787", priority: true, tags: ["Problemas", "Experimentación", "Fórmulas"] },
  { name: "Historia de España", short: "Historia", isbn: "9788468032245", tags: ["Cronología", "Fuentes", "Ejes temáticos"] },
  { name: "Inglés II", short: "Inglés", isbn: "9789925361373", tags: ["Reading", "Writing", "Grammar"] },
  { name: "Matemáticas II", short: "Matemáticas", isbn: "9788468295657", tags: ["Álgebra", "Análisis", "Geometría", "Probabilidad"] },
  { name: "Tecnología Industrial II", short: "Tecnología", isbn: null, tags: ["Procesos", "Máquinas", "Electricidad"] },
  { name: "Historia de la Filosofía", short: "Filosofía", isbn: null, tags: ["Autoras y autores", "Conceptos", "Comentario"] }
];

const weekPlan = [
  { day: "Lunes", sessions: [
    ["Lengua: repaso y comentario", 60, "Lengua"],
    ["Física: problemas guiados", 60, "Física"]
  ]},
  { day: "Martes", sessions: [
    ["Historia de España: esquema", 60, "Historia"],
    ["Matemáticas: ejercicios", 60, "Matemáticas"]
  ]},
  { day: "Miércoles", sessions: [
    ["Lengua: práctica escrita", 60, "Lengua"],
    ["Filosofía: texto y conceptos", 60, "Filosofía"]
  ]},
  { day: "Jueves", sessions: [
    ["Física: problemas de examen", 60, "Física"],
    ["Inglés: reading y writing", 60, "Inglés"]
  ]},
  { day: "Viernes", sessions: [
    ["Tecnología Industrial: teoría", 60, "Tecnología"],
    ["Matemáticas: repaso activo", 60, "Matemáticas"]
  ]},
  { day: "Sábado", sessions: [
    ["Simulacro combinado", 90, "Prueba"],
    ["Corrección y errores", 90, "Corrección"]
  ]},
  { day: "Domingo", sessions: [
    ["Repaso de errores", 90, "Repaso"],
    ["Planificar la próxima semana", 90, "Plan"]
  ]}
];

const questions = [
  { title: "¿Qué género literario predomina en el teatro de Federico García Lorca?", answers: ["Lírico", "Narrativo", "Dramático", "Ensayístico"], correct: 2 },
  { title: "En cinemática, ¿qué magnitud mide la variación de posición por unidad de tiempo?", answers: ["Aceleración", "Velocidad", "Fuerza", "Trabajo"], correct: 1 },
  { title: "¿Qué corriente filosófica se asocia con el imperativo categórico de Kant?", answers: ["Empirismo", "Idealismo trascendental", "Estoicismo", "Positivismo"], correct: 1 },
  { title: "¿Cuál fue una consecuencia importante de la Guerra Civil española?", answers: ["La Restauración", "El régimen franquista", "La primera república", "La Constitución de Cádiz"], correct: 1 },
  { title: "What is the most suitable structure to introduce an opinion in an essay?", answers: ["In conclusion", "In my opinion", "Once upon a time", "For example"], correct: 1 }
];

const storageKey = "pau-salamanca-progress";
let progress = JSON.parse(localStorage.getItem(storageKey) || "{}");
const partialsKey = "pau-salamanca-partials";
let partials = JSON.parse(localStorage.getItem(partialsKey) || "[]");
let questionIndex = 0;
let practiceActive = false;
let timerId = null;
let secondsLeft = 600;

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderPlan() {
  const root = document.getElementById("week-plan");
  root.innerHTML = weekPlan.map((day, dayIndex) => `
    <article class="day-card">
      <h3>${day.day}</h3>
      ${day.sessions.map((session, sessionIndex) => {
        const id = `${dayIndex}-${sessionIndex}`;
        const done = Boolean(progress[id]);
        return `<label class="session-row ${done ? "completed" : ""}">
          <input type="checkbox" data-session="${id}" ${done ? "checked" : ""}>
          <span class="session-name">${session[0]}</span>
          <span class="duration">${session[1]} min</span>
        </label>`;
      }).join("")}
    </article>
  `).join("");

  root.querySelectorAll("input[type=checkbox]").forEach(input => {
    input.addEventListener("change", () => {
      progress[input.dataset.session] = input.checked;
      saveProgress();
      renderPlan();
      renderSummary();
    });
  });
  renderSummary();
}

function renderSummary() {
  const completed = Object.values(progress).filter(Boolean).length;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("streak").textContent = `${completed ? "1" : "0"} día${completed === 1 ? "" : "s"}`;
}

function renderSubjects() {
  document.getElementById("subject-grid").innerHTML = subjects.map(subject => `
    <article class="subject-card ${subject.priority ? "priority" : ""}">
      <h3>${subject.name}</h3>
      ${subject.isbn ? `<p><strong>ISBN:</strong> ${subject.isbn}</p>` : `<p><strong>Temario pendiente de añadir</strong></p>`}
      ${subject.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
    </article>
  `).join("");
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewName));
  document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.view === viewName));
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

document.getElementById("reset-plan").addEventListener("click", () => {
  if (confirm("¿Restablecer todas las sesiones marcadas?")) {
    progress = {};
    saveProgress();
    renderPlan();
  }
});

function renderQuestion() {
  const question = questions[questionIndex];
  document.getElementById("question-number").textContent = `Pregunta ${questionIndex + 1} de ${questions.length}`;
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
      document.getElementById("feedback").textContent = correct ? "Correcto." : "Revisa este concepto en el temario.";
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
  questionIndex = 0;
  practiceActive = true;
  renderQuestion();
  startTimer();
  document.getElementById("start-practice").textContent = "Reiniciar simulacro";
});

document.getElementById("next-question").addEventListener("click", () => {
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    practiceActive = false;
    clearInterval(timerId);
    document.getElementById("feedback").textContent = "Simulacro completado.";
    document.getElementById("next-question").disabled = true;
  }
});

function updateCountdown() {
  const now = new Date();
  const year = now.getMonth() > 5 ? now.getFullYear() + 1 : now.getFullYear();
  const examDate = new Date(year, 5, 1);
  const days = Math.max(0, Math.ceil((examDate - now) / 86400000));
  document.getElementById("countdown").textContent = `Inicio estimado de junio de ${examDate.getFullYear()} · ${days} días para preparar`;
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
      <div class="exam-actions">
        <button class="button print-exam" data-index="${index}">Imprimir examen</button>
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
renderSubjects();
renderQuestion();
renderPartials();
updateCountdown();
