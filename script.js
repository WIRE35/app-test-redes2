const params = new URLSearchParams(window.location.search);
const temaId = params.get("tema");
const testId = params.get("test");

const tema = bancoPreguntas.find(t => t.id === temaId);
const test = tema?.tests.find(t => t.id === testId);
const parcialId = params.get('parcial') || (['parcial2','tema4','tema5','tema6','tema7','tema8','simulacro2'].includes(temaId) ? '2' : '1');
const backUrl = `parcial.html?parcial=${parcialId}`;
document.getElementById('backToPartial').href = backUrl;
document.getElementById('resultBackToPartial').href = backUrl;
if (!tema || !test) {
  document.getElementById('quiz').innerHTML = '<h1>Test no disponible</h1><p>No se ha encontrado el test solicitado.</p><a class="test-link" href="' + backUrl + '">Volver al parcial</a>';
  throw new Error('Test no encontrado: ' + temaId + '/' + testId);
}

let basePreguntas = [];

function elegirPreguntas() {
  if (test.tipo === "simulacro-parcial3") {
    const seleccion = [];
    const usados = new Set();
    for (const { id, porApartado } of test.reparto) {
      const bloque = bancoPreguntas.find(t => t.id === id);
      if (!bloque) throw new Error("No se encuentra el banco " + id);
      for (const apartado of bloque.tests) {
        const disponibles = shuffleArray(apartado.preguntas || []);
        let tomadas = 0;
        for (const pregunta of disponibles) {
          if (usados.has(pregunta.question)) continue;
          usados.add(pregunta.question);
          seleccion.push(pregunta);
          if (++tomadas === porApartado) break;
        }
        if (tomadas !== porApartado) throw new Error("No hay suficientes preguntas en " + apartado.id);
      }
    }
    if (seleccion.length !== test.cantidad) throw new Error("Reparto de simulacro incorrecto");
    return shuffleArray(seleccion);
  }
  if (test.tipo === "simulacro-parcial1") {
    // Reparto equilibrado según la extensión de los tres temas.
    const reparto = [{ id: "tema1", cantidad: 10 }, { id: "tema2", cantidad: 15 }, { id: "tema3", cantidad: 15 }];
    const seleccion = [];
    reparto.forEach(({ id, cantidad }) => {
      const bloque = bancoPreguntas.find(t => t.id === id);
      if (!bloque) throw new Error("No se encuentra el banco " + id);
      const disponibles = bloque.tests.flatMap(t => t.preguntas || []);
      if (disponibles.length < cantidad) throw new Error("No hay suficientes preguntas en " + id);
      seleccion.push(...shuffleArray(disponibles).slice(0, cantidad));
    });
    return shuffleArray(seleccion);
  }
  if (test.tipo === "simulacro-parcial2") {
    // Mismo mecanismo que el primer parcial: muestra aleatoria por tema y mezcla final.
    const reparto = [
      { id: "tema4", cantidad: 8 },
      { id: "tema5", cantidad: 12 },
      { id: "tema6", cantidad: 8 },
      { id: "tema7", cantidad: 6 },
      { id: "tema8", cantidad: 6 }
    ];
    const seleccion = [];
    reparto.forEach(({ id, cantidad }) => {
      const bloque = bancoPreguntas.find(t => t.id === id);
      if (!bloque) throw new Error("No se encuentra el banco " + id);
      const disponibles = bloque.tests.flatMap(t => t.preguntas || []);
      if (disponibles.length < cantidad) throw new Error("No hay suficientes preguntas en " + id);
      seleccion.push(...shuffleArray(disponibles).slice(0, cantidad));
    });
    return shuffleArray(seleccion);
  }
  if (test.tipo === "aleatorio") {
    const disponibles = tema.tests.flatMap(t => t.preguntas || []);
    return shuffleArray(disponibles).slice(0, test.cantidad);
  }
  if (test.tipo === "aleatorio-global") {
    const disponibles = bancoPreguntas.flatMap(t => t.tests.flatMap(x => x.preguntas || []));
    return shuffleArray(disponibles).slice(0, test.cantidad);
  }
  return test.preguntas;
}

let questions = [];
let currentQuestion = 0;

const testTitle = document.getElementById("testTitle");
const progress = document.getElementById("progress");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultSection = document.getElementById("result");
const quizSection = document.getElementById("quiz");
const scoreElement = document.getElementById("score");

testTitle.textContent = `${tema.tema} - ${test.nombre}`;

function shuffleArray(array) {
  const newArray = [...array];

  for (let i = newArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = newArray[i];
    newArray[i] = newArray[randomIndex];
    newArray[randomIndex] = temp;
  }

  return newArray;
}

function prepareQuestions() {
  basePreguntas = elegirPreguntas();
  questions = shuffleArray(basePreguntas).map((question) => {
    const answersWithCorrectInfo = question.answers.map((answer, index) => {
      return {
        text: answer,
        isCorrect: index === question.correct
      };
    });

    return {
      question: question.question,
      answers: shuffleArray(answersWithCorrectInfo),
      selectedAnswer: null
    };
  });
}

function showQuestion() {
  answersElement.innerHTML = "";

  const q = questions[currentQuestion];

  progress.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
  questionElement.textContent = q.question;

  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = "Finalizar test";
  } else {
    nextBtn.textContent = "Siguiente";
  }

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    if (q.selectedAnswer === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => selectAnswer(index));

    answersElement.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  questions[currentQuestion].selectedAnswer = selectedIndex;

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((button) => {
    button.classList.remove("selected");
  });

  buttons[selectedIndex].classList.add("selected");
}

nextBtn.addEventListener("click", () => {
  const q = questions[currentQuestion];

  if (q.selectedAnswer === null) {
    alert("Selecciona una respuesta antes de continuar.");
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  let correctAnswers = 0;

  questions.forEach((q) => {
    const selected = q.answers[q.selectedAnswer];

    if (selected && selected.isCorrect) {
      correctAnswers++;
    }
  });

  scoreElement.innerHTML = `
    Has acertado <strong>${correctAnswers}</strong> de <strong>${questions.length}</strong> preguntas.
  `;

  const reviewContainer = document.createElement("div");
  reviewContainer.classList.add("review-container");

  questions.forEach((q, questionIndex) => {
    const questionCard = document.createElement("div");
    questionCard.classList.add("review-question");

    const title = document.createElement("h3");
    title.textContent = `${questionIndex + 1}. ${q.question}`;
    questionCard.appendChild(title);

    q.answers.forEach((answer, answerIndex) => {
      const answerDiv = document.createElement("div");
      answerDiv.classList.add("review-answer");
      answerDiv.textContent = answer.text;

      const isSelected = q.selectedAnswer === answerIndex;

      if (answer.isCorrect) {
        answerDiv.classList.add("correct");
      }

      if (isSelected && !answer.isCorrect) {
        answerDiv.classList.add("incorrect");
      }

      if (isSelected) {
        answerDiv.textContent = "Tu respuesta: " + answer.text;
      }

      if (answer.isCorrect && !isSelected) {
        answerDiv.textContent = "Respuesta correcta: " + answer.text;
      }

      if (answer.isCorrect && isSelected) {
        answerDiv.textContent = "Correcta: " + answer.text;
      }

      questionCard.appendChild(answerDiv);
    });

    reviewContainer.appendChild(questionCard);
  });

  resultSection.appendChild(reviewContainer);
}

function restartQuiz() {
  currentQuestion = 0;

  const oldReview = document.querySelector(".review-container");
  if (oldReview) {
    oldReview.remove();
  }

  prepareQuestions();

  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  showQuestion();
}

prepareQuestions();
showQuestion();
