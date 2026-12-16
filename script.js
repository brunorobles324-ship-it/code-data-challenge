
// ==========================================
// CODE & DATA CHALLENGE
// Sistema principal de juegos y puntuaciones
// ==========================================

// DATOS DEL ESTUDIANTE
let points = Number(localStorage.getItem("points")) || 0;
let gamesPlayed = Number(localStorage.getItem("gamesPlayed")) || 0;

let currentGame = "";
let currentQuestion = 0;
let currentScore = 0;
let currentTimer = null;
let timeLeft = 30;
let gameFinished = false;

// ELEMENTOS DE LA PAGINA
const gameArea = document.getElementById("gameArea");
const gameContent = document.getElementById("gameContent");
const gameScore = document.getElementById("gameScore");

// ==========================================
// PREGUNTAS DE LOS JUEGOS
// ==========================================

const programmingQuestions = [
    {
        question: "¿Qué lenguaje se utiliza para estructurar una página web?",
        answers: ["HTML", "Python", "SQL"],
        correct: 0
    },
    {
        question: "¿Qué lenguaje permite dar estilos a una página web?",
        answers: ["Java", "CSS", "PHP"],
        correct: 1
    },
    {
        question: "¿Para qué sirve JavaScript?",
        answers: ["Crear interactividad", "Guardar imágenes", "Apagar el ordenador"],
        correct: 0
    },
    {
    question: "¿Qué etiqueta HTML crea un título principal?",
    answers: [
        "Etiqueta p",
        "Etiqueta h1",
        "Etiqueta img"
    ],
    correct: 1
    },
    {
        question: "¿Qué instrucción permite tomar decisiones en JavaScript?",
        answers: ["if", "print", "style"],
        correct: 0
    }
];

const databaseQuestions = [
    {
        question: "¿Qué es una base de datos?",
        answers: [
            "Un conjunto organizado de información",
            "Un programa para dibujar",
            "Un tipo de teclado"
        ],
        correct: 0
    },
    {
        question: "¿Qué es una tabla en una base de datos?",
        answers: [
            "Una imagen",
            "Una estructura que organiza datos",
            "Un navegador"
        ],
        correct: 1
    },
    {
        question: "¿Qué representa un registro?",
        answers: [
            "Una fila de datos",
            "Una columna vacía",
            "Un archivo de música"
        ],
        correct: 0
    },
    {
        question: "¿Para qué sirve SQL?",
        answers: [
            "Editar fotografías",
            "Consultar y gestionar datos",
            "Diseñar videojuegos"
        ],
        correct: 1
    },
    {
        question: "¿Qué es un campo?",
        answers: [
            "Una columna que almacena un dato",
            "Una computadora",
            "Una página web"
        ],
        correct: 0
    }
];

// ==========================================
// INICIAR UN JUEGO
// ==========================================

function startGame(game) {

    clearInterval(currentTimer);

    currentGame = game;
    currentQuestion = 0;
    currentScore = 0;
    gameFinished = false;

    document.querySelector("main").classList.add("hidden");
    gameArea.classList.remove("hidden");

    gameScore.textContent = "⭐ 0 puntos";

    window.scrollTo(0, 0);

    if (game === "programming") {
        showQuiz(programmingQuestions, "Quiz de programación");
    }

    else if (game === "database") {
        showQuiz(databaseQuestions, "Bases de datos");
    }

    else if (game === "ordering") {
        showOrderingGame();
    }

    else if (game === "memory") {
        showMemoryGame();
    }

    else if (game === "timer") {
        startTimerGame();
    }
}

// ==========================================
// MOSTRAR PREGUNTAS
// ==========================================

function showQuiz(questions, title) {

    const q = questions[currentQuestion];

    gameContent.innerHTML = `
        <div class="game-panel">
            <span class="tag">DESAFÍO</span>
            <h2>${title}</h2>

            <p class="question-number">
                Pregunta ${currentQuestion + 1} de ${questions.length}
            </p>

            <h3 class="game-question">${q.question}</h3>

            <div class="answer-list">
                ${q.answers.map((answer, index) => `
                    <button class="answer-button"
                        onclick="checkQuizAnswer(${index})">
                        ${answer}
                    </button>
                `).join("")}
            </div>

            <p id="feedback" class="game-feedback"></p>
            <button id="nextButton" class="next-button hidden"
                onclick="nextQuizQuestion()">
                Siguiente pregunta →
            </button>
        </div>
    `;
}

// ==========================================
// COMPROBAR RESPUESTA DEL QUIZ
// ==========================================

function checkQuizAnswer(answerIndex) {

    if (gameFinished) return;

    const questions = currentGame === "programming"
        ? programmingQuestions
        : databaseQuestions;

    const correct = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-button");

    buttons.forEach(button => button.disabled = true);

    if (answerIndex === correct) {
        currentScore += 20;
        document.getElementById("feedback").textContent =
            "¡Correcto! Has ganado 20 puntos.";
    } else {
        document.getElementById("feedback").textContent =
            "Respuesta incorrecta. ¡Sigue aprendiendo!";
    }

    gameScore.textContent = `⭐ ${currentScore} puntos`;

    document.getElementById("nextButton").classList.remove("hidden");
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function nextQuizQuestion() {

    const questions = currentGame === "programming"
        ? programmingQuestions
        : databaseQuestions;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuiz(
            questions,
            currentGame === "programming"
                ? "Quiz de programación"
                : "Bases de datos"
        );
    } else {
        finishGame(currentScore);
    }
}

// ==========================================
// JUEGO: ORDENA EL CODIGO
// ==========================================

function showOrderingGame() {

    const correctOrder = [
        "let edad = 16;",
        "if (edad >= 18) {",
        "console.log('Eres mayor de edad');",
        "}"
    ];

    let selectedOrder = [];

    const shuffled = [
        "}",
        "console.log('Eres mayor de edad');",
        "let edad = 16;",
        "if (edad >= 18) {"
    ];

    gameContent.innerHTML = `
        <div class="game-panel">
            <span class="tag">DESAFÍO DE LÓGICA</span>
            <h2>Ordena el código</h2>

            <p>Selecciona las instrucciones en el orden correcto
            para formar un pequeño programa.</p>

            <div class="answer-list" id="codeOptions">
                ${shuffled.map((line, index) => `
                    <button class="answer-button"
                        onclick="selectCodeLine(${index})">
                        ${line}
                    </button>
                `).join("")}
            </div>

            <h3>Tu código:</h3>
            <div id="selectedCode" class="selected-code">
                Selecciona las instrucciones...
            </div>

            <p id="feedback" class="game-feedback"></p>

            <button class="next-button"
                onclick="checkOrderingGame()">
                Comprobar código
            </button>

            <button class="back-button"
                onclick="showOrderingGame()">
                Reiniciar
            </button>
        </div>
    `;

    window.selectedOrder = selectedOrder;
    window.correctOrder = correctOrder;
    window.shuffledOrder = shuffled;
}

function selectCodeLine(index) {

    if (gameFinished) return;

    const line = window.shuffledOrder[index];

    if (window.selectedOrder.includes(line)) return;

    window.selectedOrder.push(line);

    document.getElementById("selectedCode").textContent =
        window.selectedOrder.join("\n");

    const buttons = document.querySelectorAll("#codeOptions button");
    buttons[index].disabled = true;
}

function checkOrderingGame() {

    const feedback = document.getElementById("feedback");

    if (window.selectedOrder.length !== window.correctOrder.length) {
        feedback.textContent = "Selecciona las cuatro instrucciones.";
        return;
    }

    const correct = window.selectedOrder.every(
        (line, index) => line === window.correctOrder[index]
    );

    if (correct) {
        feedback.textContent = "¡Excelente! Ordenaste correctamente el código.";
        finishGame(50);
    } else {
        feedback.textContent = "El orden no es correcto. Puedes reiniciar e intentarlo otra vez.";
    }
}

// ==========================================
// JUEGO: MEMORIA INFORMATICA
// ==========================================

function showMemoryGame() {

    const pairs = [
        ["HTML", "Estructura web"],
        ["CSS", "Estilos web"],
        ["JavaScript", "Interactividad"],
        ["SQL", "Gestionar datos"],
        ["CPU", "Procesador"],
        ["RAM", "Memoria temporal"]
    ];

    let cards = [];

    pairs.forEach((pair, index) => {
        cards.push({ id: index, text: pair[0] });
        cards.push({ id: index, text: pair[1] });
    });

    cards.sort(() => Math.random() - 0.5);

    window.memoryCards = cards;
    window.flippedCards = [];
    window.matchedCards = [];

    gameContent.innerHTML = `
        <div class="game-panel">
            <span class="tag">JUEGO DE MEMORIA</span>
            <h2>Encuentra las parejas</h2>
            <p>Encuentra los conceptos relacionados.</p>

            <div class="memory-grid">
                ${cards.map((card, index) => `
                    <button class="memory-card"
                        id="memory-${index}"
                        onclick="flipMemoryCard(${index})">
                        ?
                    </button>
                `).join("")}
            </div>

            <p id="feedback" class="game-feedback">
                Parejas encontradas: 0 de 6
            </p>
        </div>
    `;
}

function flipMemoryCard(index) {

    if (gameFinished) return;
    if (window.flippedCards.length === 2) return;
    if (window.matchedCards.includes(index)) return;
    if (window.flippedCards.includes(index)) return;

    const card = window.memoryCards[index];

    document.getElementById(`memory-${index}`).textContent = card.text;

    window.flippedCards.push(index);

    if (window.flippedCards.length === 2) {

        const [first, second] = window.flippedCards;

        if (
            window.memoryCards[first].id ===
            window.memoryCards[second].id
        ) {
            window.matchedCards.push(first, second);
            window.flippedCards = [];

            document.getElementById("feedback").textContent =
                `¡Pareja encontrada! ${window.matchedCards.length / 2} de 6`;

            if (window.matchedCards.length === 12) {
                finishGame(60);
            }

        } else {

            setTimeout(() => {

                document.getElementById(`memory-${first}`).textContent = "?";
                document.getElementById(`memory-${second}`).textContent = "?";

                window.flippedCards = [];

            }, 900);
        }
    }
}

// ==========================================
// JUEGO: RETO CONTRA EL TIEMPO
// ==========================================

function startTimerGame() {

    currentQuestion = 0;
    currentScore = 0;
    timeLeft = 30;

    gameContent.innerHTML = `
        <div class="game-panel">
            <span class="tag">RETO CONTRA EL TIEMPO</span>
            <h2>¡Responde antes de que termine el tiempo!</h2>

            <h3 id="timerDisplay">⏱️ 30 segundos</h3>

            <div id="timerQuestion"></div>
        </div>
    `;

    showTimerQuestion();

    currentTimer = setInterval(() => {

        timeLeft--;

        const display = document.getElementById("timerDisplay");

        if (display) {
            display.textContent = `⏱️ ${timeLeft} segundos`;
        }

        if (timeLeft <= 0) {
            finishGame(currentScore);
        }

    }, 1000);
}

function showTimerQuestion() {

    const q = programmingQuestions[currentQuestion];

    document.getElementById("timerQuestion").innerHTML = `
        <p class="question-number">
            Pregunta ${currentQuestion + 1} de 5
        </p>

        <h3 class="game-question">${q.question}</h3>

        <div class="answer-list">
            ${q.answers.map((answer, index) => `
                <button class="answer-button"
                    onclick="answerTimerQuestion(${index})">
                    ${answer}
                </button>
            `).join("")}
        </div>

        <p id="timerFeedback" class="game-feedback"></p>
    `;
}

function answerTimerQuestion(answerIndex) {

    if (gameFinished) return;

    const q = programmingQuestions[currentQuestion];
    const buttons = document.querySelectorAll("#timerQuestion button");

    buttons.forEach(button => button.disabled = true);

    if (answerIndex === q.correct) {
        currentScore += 20;
        document.getElementById("timerFeedback").textContent =
            "¡Correcto! +20 puntos";
    } else {
        document.getElementById("timerFeedback").textContent =
            "Respuesta incorrecta.";
    }

    gameScore.textContent = `⭐ ${currentScore} puntos`;

    currentQuestion++;

    if (currentQuestion >= programmingQuestions.length) {
        finishGame(currentScore);
    } else {
        setTimeout(() => {
            if (!gameFinished) showTimerQuestion();
        }, 700);
    }
}

// ==========================================
// FINALIZAR JUEGO Y GUARDAR PUNTOS
// ==========================================

function finishGame(score) {

    if (gameFinished) return;

    gameFinished = true;
    clearInterval(currentTimer);

    points += score;
    gamesPlayed++;

    localStorage.setItem("points", points);
    localStorage.setItem("gamesPlayed", gamesPlayed);

    updateStats();

    gameContent.innerHTML = `
        <div class="game-panel result-panel">
            <span class="tag">DESAFÍO FINALIZADO</span>
            <h2>¡Buen trabajo!</h2>
            <p>Has terminado este juego.</p>

            <h1>⭐ ${score} puntos</h1>

            <p>Tu puntuación total es de ${points} puntos.</p>

            <button class="next-button" onclick="showHome()">
                Volver a los juegos →
            </button>
        </div>
    `;

    gameScore.textContent = `⭐ ${score} puntos`;
}

// ==========================================
// ACTUALIZAR ESTADISTICAS Y NIVEL
// ==========================================

function updateStats() {

    const level = Math.floor(points / 100) + 1;
    const pointsInLevel = points % 100;
    const pointsNeeded = 100 - pointsInLevel;

    document.getElementById("headerPoints").textContent = points;
    document.getElementById("gamesPlayed").textContent = gamesPlayed;
    document.getElementById("totalPoints").textContent = points;
    document.getElementById("userLevel").textContent = level;

    document.getElementById("progressLevel").textContent =
        `Nivel ${level}`;

    document.getElementById("progressDescription").textContent =
        level === 1 ? "Principiante" :
        level < 5 ? "Aprendiz" : "Experto";

    document.getElementById("progressPoints").textContent =
        `${pointsInLevel} / 100 puntos`;

    document.getElementById("progressFill").style.width =
        `${pointsInLevel}%`;

    document.getElementById("nextLevel").textContent =
        `Te faltan ${pointsNeeded} puntos para el siguiente nivel.`;
}

// ==========================================
// VOLVER A LA PAGINA PRINCIPAL
// ==========================================

function showHome() {

    clearInterval(currentTimer);

    gameArea.classList.add("hidden");
    document.querySelector("main").classList.remove("hidden");

    window.scrollTo(0, 0);
}

// CARGAR DATOS AL ABRIR LA PAGINA
updateStats();
