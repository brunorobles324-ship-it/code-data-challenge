
// ==========================================
// CODE & DATA CHALLENGE
// SISTEMA COMPLETO DE JUEGOS, CUENTAS Y DESBLOQUEOS
// ==========================================


// ==========================================
// 1. VARIABLES PRINCIPALES
// ==========================================

let points = 0;
let gamesPlayed = 0;
let currentUser = null;

let currentGame = "";
let currentQuestion = 0;
let currentScore = 0;
let currentTimer = null;
let timeLeft = 30;
let gameFinished = false;
let currentQuestions = [];

const gameArea = document.getElementById("gameArea");
const gameContent = document.getElementById("gameContent");
const gameScore = document.getElementById("gameScore");

gameScore.classList.add("game-score");


// ==========================================
// 2. CONFIGURACIÓN DE JUEGOS
// ==========================================

const games = [
    {
        id: "debugging",
        title: "Reto de depuración",
        description: "Encuentra errores en pequeños fragmentos de código.",
        icon: "🐞",
        level: 10
    },
    {
        id: "logic",
        title: "Desafío de lógica",
        description: "Resuelve problemas utilizando tu razonamiento.",
        icon: "🧠",
        level: 20
    },
    {
        id: "sqlmaster",
        title: "Maestro de bases de datos",
        description: "Demuestra tus conocimientos sobre SQL y datos.",
        icon: "🗄️",
        level: 30
    },
    {
        id: "algorithms",
        title: "Desafío de algoritmos",
        description: "Aprende a organizar instrucciones para resolver problemas.",
        icon: "⚙️",
        level: 40
    },
    {
        id: "final",
        title: "Reto final",
        description: "Pon a prueba todo lo que has aprendido.",
        icon: "🏆",
        level: 50
    }
];

const gameThemes = [
    "theme-programming",
    "theme-database",
    "theme-ordering",
    "theme-memory",
    "theme-timer",
    "theme-debugging",
    "theme-logic",
    "theme-sqlmaster",
    "theme-algorithms",
    "theme-final"
];

function getLevel() {
    return Math.floor(points / 100) + 1;
}

function isGameUnlocked(gameId) {
    const game = games.find(item => item.id === gameId);

    if (!game) return true;

    return getLevel() >= game.level;
}

function setGameTheme(game) {
    clearGameTheme();
    document.body.classList.add(`theme-${game}`);
}

function clearGameTheme() {
    document.body.classList.remove(...gameThemes);
}


// ==========================================
// 3. PREGUNTAS DE LOS JUEGOS
// ==========================================

const programmingQuestions = [
    {
        question: "¿Qué lenguaje se utiliza para estructurar una página web?",
        answers: ["HTML", "Python", "SQL"],
        correct: 0,
        explanation: "HTML organiza el contenido de una página web, como títulos, párrafos, imágenes y enlaces."
    },
    {
        question: "¿Qué lenguaje permite dar estilos a una página web?",
        answers: ["Java", "CSS", "PHP"],
        correct: 1,
        explanation: "CSS permite cambiar colores, tamaños, fuentes y distribución de los elementos."
    },
    {
        question: "¿Para qué sirve JavaScript?",
        answers: ["Crear interactividad", "Guardar imágenes", "Apagar el ordenador"],
        correct: 0,
        explanation: "JavaScript permite agregar funciones interactivas, como botones, juegos y formularios."
    },
    {
        question: "¿Qué etiqueta HTML crea un título principal?",
        answers: ["p", "h1", "img"],
        correct: 1,
        explanation: "La etiqueta h1 se utiliza para crear un encabezado principal."
    },
    {
        question: "¿Qué instrucción permite tomar decisiones en JavaScript?",
        answers: ["if", "print", "style"],
        correct: 0,
        explanation: "if permite ejecutar acciones dependiendo de si una condición es verdadera o falsa."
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
        correct: 0,
        explanation: "Una base de datos almacena información de forma organizada para poder consultarla y modificarla."
    },
    {
        question: "¿Qué es una tabla en una base de datos?",
        answers: [
            "Una imagen",
            "Una estructura que organiza datos",
            "Un navegador"
        ],
        correct: 1,
        explanation: "Una tabla organiza la información en filas y columnas."
    },
    {
        question: "¿Qué representa un registro?",
        answers: [
            "Una fila de datos",
            "Una columna vacía",
            "Un archivo de música"
        ],
        correct: 0,
        explanation: "Un registro es una fila que contiene información relacionada con un elemento."
    },
    {
        question: "¿Para qué sirve SQL?",
        answers: [
            "Editar fotografías",
            "Consultar y gestionar datos",
            "Diseñar videojuegos"
        ],
        correct: 1,
        explanation: "SQL permite consultar, insertar, modificar y eliminar información en bases de datos."
    },
    {
        question: "¿Qué es un campo?",
        answers: [
            "Una columna que almacena un dato",
            "Una computadora",
            "Una página web"
        ],
        correct: 0,
        explanation: "Un campo almacena un tipo específico de información, como nombres o edades."
    }
];

const debuggingQuestions = [
    {
        question: "¿Cuál de estas instrucciones tiene un error de sintaxis?",
        answers: [
            "let edad = 16;",
            "let edad = ;",
            "let nombre = 'Ana';"
        ],
        correct: 1,
        explanation: "La segunda instrucción no asigna ningún valor después del signo igual."
    },
    {
        question: "¿Qué error tiene esta instrucción: console.log('Hola'?",
        answers: [
            "Falta cerrar el paréntesis",
            "Falta una imagen",
            "Tiene demasiadas variables"
        ],
        correct: 0,
        explanation: "La instrucción necesita un paréntesis de cierre para completar la llamada a console.log."
    },
    {
        question: "¿Cuál es el nombre correcto de esta variable?",
        answers: [
            "let 2nombre = 'Luis';",
            "let nombre = 'Luis';",
            "let nombre usuario = 'Luis';"
        ],
        correct: 1,
        explanation: "El nombre de una variable no debe comenzar con un número ni contener espacios."
    },
    {
        question: "¿Qué símbolo se utiliza para comparar igualdad estricta en JavaScript?",
        answers: ["=", "===", "=>"],
        correct: 1,
        explanation: "El operador === compara el valor y el tipo de dos elementos."
    },
    {
        question: "¿Qué ocurre si olvidamos cerrar una llave de un bloque?",
        answers: [
            "Puede producirse un error de sintaxis",
            "La página cambia de color",
            "Se crea una base de datos"
        ],
        correct: 0,
        explanation: "Las llaves delimitan bloques de código y deben estar correctamente abiertas y cerradas."
    }
];

const logicQuestions = [
    {
        question: "Si una variable vale 5 y ejecutamos edad = edad + 3, ¿cuánto vale?",
        answers: ["5", "8", "3"],
        correct: 1,
        explanation: "Se suma 3 al valor inicial de 5. El resultado es 8."
    },
    {
        question: "¿Qué estructura permite repetir instrucciones?",
        answers: ["for", "h1", "color"],
        correct: 0,
        explanation: "El ciclo for permite repetir un bloque de instrucciones."
    },
    {
        question: "Si 10 es mayor que 5, ¿qué resultado tiene 10 > 5?",
        answers: ["Falso", "Verdadero", "Ninguno"],
        correct: 1,
        explanation: "El operador > comprueba si el valor de la izquierda es mayor que el de la derecha."
    },
    {
        question: "¿Qué sucede si una condición de if es falsa?",
        answers: [
            "Se ejecuta automáticamente todo el programa",
            "No se ejecuta el bloque de ese if",
            "Se elimina la variable"
        ],
        correct: 1,
        explanation: "El bloque de if solamente se ejecuta cuando su condición es verdadera."
    },
    {
        question: "¿Cuál es el resultado de 4 * 3 + 2?",
        answers: ["20", "14", "18"],
        correct: 1,
        explanation: "Primero se realiza la multiplicación: 4 por 3 es 12. Luego se suma 2 y el resultado es 14."
    }
];

const sqlMasterQuestions = [
    {
        question: "¿Qué instrucción SQL permite consultar datos?",
        answers: ["SELECT", "DELETE", "UPDATE"],
        correct: 0,
        explanation: "SELECT permite recuperar información almacenada en una tabla."
    },
    {
        question: "¿Qué instrucción permite agregar un registro?",
        answers: ["INSERT INTO", "DROP", "SELECT"],
        correct: 0,
        explanation: "INSERT INTO permite insertar nuevos registros en una tabla."
    },
    {
        question: "¿Para qué se utiliza WHERE?",
        answers: [
            "Para filtrar registros según una condición",
            "Para cambiar el color de una tabla",
            "Para crear imágenes"
        ],
        correct: 0,
        explanation: "WHERE establece condiciones para seleccionar los registros que cumplen determinados criterios."
    },
    {
        question: "¿Qué instrucción modifica registros existentes?",
        answers: ["UPDATE", "INSERT", "CREATE"],
        correct: 0,
        explanation: "UPDATE modifica los datos de registros que ya existen."
    },
    {
        question: "¿Qué instrucción elimina registros de una tabla?",
        answers: ["DELETE", "SELECT", "FROM"],
        correct: 0,
        explanation: "DELETE permite eliminar registros de una tabla."
    }
];

const algorithmQuestions = [
    {
        question: "¿Qué es un algoritmo?",
        answers: [
            "Una secuencia ordenada de pasos para resolver un problema",
            "Un dispositivo electrónico",
            "Un lenguaje de diseño"
        ],
        correct: 0,
        explanation: "Un algoritmo es un conjunto ordenado de instrucciones que permite resolver un problema."
    },
    {
        question: "¿Qué se debe identificar primero al resolver un problema?",
        answers: [
            "El problema y sus datos",
            "El color de la pantalla",
            "El nombre del archivo"
        ],
        correct: 0,
        explanation: "Primero debemos comprender el problema y reconocer qué información necesitamos."
    },
    {
        question: "¿Para qué sirve un diagrama de flujo?",
        answers: [
            "Representar gráficamente un proceso",
            "Guardar fotografías",
            "Reproducir música"
        ],
        correct: 0,
        explanation: "Un diagrama de flujo representa visualmente los pasos y decisiones de un proceso."
    },
    {
        question: "¿Qué figura suele representar una decisión en un diagrama de flujo?",
        answers: ["Rombo", "Círculo", "Rectángulo"],
        correct: 0,
        explanation: "El rombo representa una decisión que puede tener diferentes caminos."
    },
    {
        question: "¿Qué representa el inicio o final en un diagrama de flujo?",
        answers: ["Un óvalo", "Un rombo", "Una flecha"],
        correct: 0,
        explanation: "El óvalo representa el inicio o el final de un proceso."
    }
];

const finalQuestions = [
    ...programmingQuestions,
    ...databaseQuestions,
    ...debuggingQuestions,
    ...logicQuestions,
    ...sqlMasterQuestions
];


// ==========================================
// 4. SISTEMA DE CUENTAS
// ==========================================

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("cdcUsers")) || [];
    } catch (error) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem("cdcUsers", JSON.stringify(users));
}

function showLogin() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");

    document.getElementById("authMessage").textContent = "";
}

function showRegister() {
    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");

    document.getElementById("authMessage").textContent = "";
}


// ==========================================
// 5. REGISTRAR UNA CUENTA
// ==========================================

function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("authMessage");
    const users = getUsers();

    if (users.some(user => user.email === email)) {
        message.textContent = "Este correo ya está registrado.";
        return;
    }

    const newUser = {
        name,
        email,
        password,
        points: 0,
        gamesPlayed: 0
    };

    users.push(newUser);
    saveUsers(users);

    document.getElementById("registerForm").reset();

    showLogin();
    message.textContent = "¡Cuenta creada correctamente! Ahora inicia sesión.";
}


// ==========================================
// 6. INICIAR SESIÓN
// ==========================================

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = getUsers();

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (!user) {
        document.getElementById("authMessage").textContent =
            "Correo o contraseña incorrectos.";
        return;
    }

    currentUser = user;
    localStorage.setItem("cdcCurrentUser", user.email);

    document.getElementById("loginForm").reset();
    document.getElementById("authMessage").textContent = "";

    enterApp();
}


// ==========================================
// 7. ENTRAR A LA PÁGINA
// ==========================================

function enterApp() {
    if (!currentUser) return;

    points = Number(currentUser.points) || 0;
    gamesPlayed = Number(currentUser.gamesPlayed) || 0;

    document.getElementById("authScreen").classList.add("hidden");

    document.querySelector(".navbar").classList.remove("hidden");
    document.querySelector("main").classList.remove("hidden");
    document.querySelector("footer").classList.remove("hidden");

    gameArea.classList.add("hidden");
    clearGameTheme();

    let userArea = document.getElementById("userAccount");

    if (!userArea) {
        userArea = document.createElement("div");
        userArea.id = "userAccount";
        userArea.className = "user-account";
        document.querySelector(".navbar").appendChild(userArea);
    }

    userArea.innerHTML = "";

    const userName = document.createElement("span");
    userName.textContent = "Hola, " + currentUser.name;

    const logoutButton = document.createElement("button");
    logoutButton.textContent = "Cerrar sesión";
    logoutButton.type = "button";
    logoutButton.onclick = logoutUser;

    userArea.appendChild(userName);
    userArea.appendChild(logoutButton);

    createNewGameCards();
    updateStats();
    showHome();
}


// ==========================================
// 8. CREAR LAS TARJETAS DE LOS NUEVOS JUEGOS
// ==========================================

function createNewGameCards() {
    const grid = document.querySelector(".games-grid");

    if (!grid) return;

    games.forEach(game => {
        if (document.getElementById(`card-${game.id}`)) return;

        const card = document.createElement("article");

        card.id = `card-${game.id}`;
        card.className = "game-card extra-game-card";
        card.dataset.game = game.id;

        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>

            <div class="lock-label"></div>

            <h3>${game.title}</h3>

            <p>${game.description}</p>

            <button
                type="button"
                onclick="startGame('${game.id}')">
            </button>
        `;

        grid.appendChild(card);
    });

    updateGameCards();
}


// ==========================================
// 9. ACTUALIZAR CANDADOS Y DESBLOQUEOS
// ==========================================

function updateGameCards() {
    games.forEach(game => {
        const card = document.getElementById(`card-${game.id}`);

        if (!card) return;

        const unlocked = isGameUnlocked(game.id);
        const label = card.querySelector(".lock-label");
        const button = card.querySelector("button");

        card.classList.toggle("locked-game", !unlocked);
        card.classList.toggle("unlocked-game", unlocked);

        if (unlocked) {
            label.textContent = "🔓 DESBLOQUEADO";
            button.textContent = "Jugar ahora →";
        } else {
            label.textContent = `🔒 NIVEL ${game.level}`;
            button.textContent = `🔒 Desbloquear en nivel ${game.level}`;
        }
    });
}


// ==========================================
// 10. GUARDAR EL PROGRESO
// ==========================================

function saveUserProgress() {
    if (!currentUser) return;

    const users = getUsers();

    const userIndex = users.findIndex(
        user => user.email === currentUser.email
    );

    if (userIndex === -1) return;

    users[userIndex].points = points;
    users[userIndex].gamesPlayed = gamesPlayed;

    saveUsers(users);
    currentUser = users[userIndex];
}


// ==========================================
// 11. CERRAR SESIÓN
// ==========================================

function logoutUser() {
    clearInterval(currentTimer);
    currentTimer = null;

    gameFinished = true;

    localStorage.removeItem("cdcCurrentUser");

    currentUser = null;
    points = 0;
    gamesPlayed = 0;

    gameArea.classList.add("hidden");
    clearGameTheme();

    document.querySelector(".navbar").classList.add("hidden");
    document.querySelector("main").classList.add("hidden");
    document.querySelector("footer").classList.add("hidden");

    document.getElementById("authScreen").classList.remove("hidden");
    document.getElementById("userAccount")?.remove();

    showLogin();
    window.scrollTo(0, 0);
}


// ==========================================
// 12. RECUPERAR LA SESIÓN
// ==========================================

function initializeAuth() {
    const savedEmail = localStorage.getItem("cdcCurrentUser");

    if (savedEmail) {
        const users = getUsers();

        const user = users.find(user => user.email === savedEmail);

        if (user) {
            currentUser = user;
            enterApp();
            return;
        }

        localStorage.removeItem("cdcCurrentUser");
    }

    currentUser = null;
    clearGameTheme();

    document.getElementById("authScreen").classList.remove("hidden");

    document.querySelector(".navbar").classList.add("hidden");
    document.querySelector("main").classList.add("hidden");
    document.querySelector("footer").classList.add("hidden");

    gameArea.classList.add("hidden");

    showLogin();
}


// ==========================================
// 13. INICIAR UN JUEGO
// ==========================================

function startGame(game) {
    if (!currentUser) {
        alert("Primero debes iniciar sesión.");
        return;
    }

    if (!isGameUnlocked(game)) {
        const lockedGame = games.find(item => item.id === game);

        if (lockedGame) {
            alert(`Este juego se desbloquea al alcanzar el nivel ${lockedGame.level}.`);
        }

        return;
    }

    clearInterval(currentTimer);
    currentTimer = null;

    currentGame = game;
    currentQuestion = 0;
    currentScore = 0;
    gameFinished = false;

    setGameTheme(game);

    document.querySelector("main").classList.add("hidden");
    gameArea.classList.remove("hidden");

    gameScore.textContent = "⭐ 0 puntos";

    window.scrollTo(0, 0);

    const quizGames = {
        programming: [programmingQuestions, "Quiz de programación"],
        database: [databaseQuestions, "Bases de datos"],
        debugging: [debuggingQuestions, "Reto de depuración"],
        logic: [logicQuestions, "Desafío de lógica"],
        sqlmaster: [sqlMasterQuestions, "Maestro de bases de datos"],
        algorithms: [algorithmQuestions, "Desafío de algoritmos"],
        final: [finalQuestions, "Reto final"]
    };

    if (quizGames[game]) {
        currentQuestions = quizGames[game][0];

        if (game === "final") {
            currentQuestions = [...currentQuestions].sort(
                () => Math.random() - 0.5
            );
        }

        showQuiz(currentQuestions, quizGames[game][1]);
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
// 14. MOSTRAR PREGUNTAS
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
                    <button
                        class="answer-button"
                        onclick="checkQuizAnswer(${index})">
                        ${answer}
                    </button>
                `).join("")}
            </div>

            <div id="feedback" class="game-feedback"></div>

            <button
                id="nextButton"
                class="next-button hidden"
                onclick="nextQuizQuestion()">
                Siguiente pregunta →
            </button>

        </div>
    `;
}


// ==========================================
// 15. EXPLICACIÓN DE RESPUESTAS
// ==========================================

function showIncorrectExplanation(question, feedbackId) {
    const feedback = document.getElementById(feedbackId);

    if (!feedback) return;

    const correctAnswer = question.answers[question.correct];

    feedback.innerHTML = `
        <strong>❌ Respuesta incorrecta.</strong>

        <p>
            <strong>Respuesta correcta:</strong>
            ${correctAnswer}
        </p>

        <p>
            <strong>Concepto:</strong>
            ${question.explanation}
        </p>
    `;
}


// ==========================================
// 16. COMPROBAR RESPUESTA DEL QUIZ
// ==========================================

function checkQuizAnswer(answerIndex) {
    if (gameFinished) return;

    const question = currentQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (answerIndex === question.correct) {
        currentScore += 20;

        document.getElementById("feedback").textContent =
            "¡Correcto! Has ganado 20 puntos.";
    } else {
        showIncorrectExplanation(question, "feedback");
    }

    gameScore.textContent = `⭐ ${currentScore} puntos`;

    document.getElementById("nextButton").classList.remove("hidden");
}


// ==========================================
// 17. SIGUIENTE PREGUNTA
// ==========================================

function nextQuizQuestion() {
    if (gameFinished) return;

    currentQuestion++;

    if (currentQuestion < currentQuestions.length) {
        const title =
            document.querySelector(".game-panel h2")?.textContent || "Desafío";

        showQuiz(currentQuestions, title);
    } else {
        finishGame(currentScore);
    }
}


// ==========================================
// 18. JUEGO: ORDENA EL CÓDIGO
// ==========================================

function showOrderingGame() {
    const correctOrder = [
        "let edad = 16;",
        "if (edad >= 18) {",
        "console.log('Eres mayor de edad');",
        "}"
    ];

    const shuffled = [
        "}",
        "console.log('Eres mayor de edad');",
        "let edad = 16;",
        "if (edad >= 18) {"
    ];

    window.selectedOrder = [];
    window.correctOrder = correctOrder;
    window.shuffledOrder = shuffled;

    gameContent.innerHTML = `
        <div class="game-panel">

            <span class="tag">DESAFÍO DE LÓGICA</span>

            <h2>Ordena el código</h2>

            <p>
                Selecciona las instrucciones en el orden correcto
                para formar un pequeño programa.
            </p>

            <div class="answer-list" id="codeOptions">
                ${shuffled.map((line, index) => `
                    <button
                        class="answer-button"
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

            <button
                class="next-button"
                onclick="checkOrderingGame()">
                Comprobar código
            </button>

            <button
                class="back-button"
                onclick="showOrderingGame()">
                Reiniciar
            </button>

        </div>
    `;
}

function selectCodeLine(index) {
    if (gameFinished) return;

    const line = window.shuffledOrder[index];

    if (window.selectedOrder.includes(line)) return;

    window.selectedOrder.push(line);

    document.getElementById("selectedCode").textContent =
        window.selectedOrder.join("\n");

    document.querySelectorAll("#codeOptions button")[index].disabled = true;
}

function checkOrderingGame() {
    if (gameFinished) return;

    const feedback = document.getElementById("feedback");

    if (window.selectedOrder.length !== window.correctOrder.length) {
        feedback.textContent = "Selecciona las cuatro instrucciones.";
        return;
    }

    const correct = window.selectedOrder.every(
        (line, index) => line === window.correctOrder[index]
    );

    if (correct) {
        finishGame(50);
    } else {
        feedback.innerHTML = `
            <strong>❌ El orden no es correcto.</strong>

            <p>
                Primero se declara la variable edad, después se evalúa
                la condición con if y finalmente se ejecuta el mensaje
                con console.log.
            </p>

            <p>Puedes reiniciar e intentarlo otra vez.</p>
        `;
    }
}


// ==========================================
// 19. JUEGO: MEMORIA INFORMÁTICA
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

    const cards = [];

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
                    <button
                        class="memory-card"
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
                if (gameFinished) return;

                const firstCard = document.getElementById(`memory-${first}`);
                const secondCard = document.getElementById(`memory-${second}`);

                if (firstCard && secondCard) {
                    firstCard.textContent = "?";
                    secondCard.textContent = "?";
                }

                window.flippedCards = [];
            }, 900);
        }
    }
}


// ==========================================
// 20. JUEGO: RETO CONTRA EL TIEMPO
// ==========================================

function startTimerGame() {
    currentQuestions = [...programmingQuestions];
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
        if (gameFinished) {
            clearInterval(currentTimer);
            currentTimer = null;
            return;
        }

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
    const q = currentQuestions[currentQuestion];

    document.getElementById("timerQuestion").innerHTML = `
        <p class="question-number">
            Pregunta ${currentQuestion + 1} de ${currentQuestions.length}
        </p>

        <h3 class="game-question">${q.question}</h3>

        <div class="answer-list">
            ${q.answers.map((answer, index) => `
                <button
                    class="answer-button"
                    onclick="answerTimerQuestion(${index})">
                    ${answer}
                </button>
            `).join("")}
        </div>

        <div id="timerFeedback" class="game-feedback"></div>
    `;
}

function answerTimerQuestion(answerIndex) {
    if (gameFinished) return;

    const q = currentQuestions[currentQuestion];

    document.querySelectorAll("#timerQuestion button").forEach(
        button => button.disabled = true
    );

    if (answerIndex === q.correct) {
        currentScore += 20;

        document.getElementById("timerFeedback").textContent =
            "¡Correcto! +20 puntos";
    } else {
        showIncorrectExplanation(q, "timerFeedback");
    }

    gameScore.textContent = `⭐ ${currentScore} puntos`;

    currentQuestion++;

    if (currentQuestion >= currentQuestions.length) {
        setTimeout(() => {
            if (!gameFinished) finishGame(currentScore);
        }, 1800);
    } else {
        setTimeout(() => {
            if (!gameFinished) showTimerQuestion();
        }, 1800);
    }
}


// ==========================================
// 21. DETECTAR NUEVOS DESBLOQUEOS
// ==========================================

function getNewlyUnlockedGames(oldLevel, newLevel) {
    return games.filter(game =>
        game.level > oldLevel && game.level <= newLevel
    );
}


// ==========================================
// 22. FINALIZAR JUEGO Y GUARDAR PUNTOS
// ==========================================

function finishGame(score) {
    if (gameFinished || !currentUser) return;

    gameFinished = true;

    clearInterval(currentTimer);
    currentTimer = null;

    const oldLevel = getLevel();

    points += score;
    gamesPlayed++;

    const newLevel = getLevel();

    const newlyUnlocked = getNewlyUnlockedGames(
        oldLevel,
        newLevel
    );

    saveUserProgress();
    updateStats();

    let unlockMessage = "";

    if (newlyUnlocked.length > 0) {
        unlockMessage = `
            <div class="unlock-notification">

                <h3>🎉 ¡Nuevos juegos desbloqueados!</h3>

                ${newlyUnlocked.map(game => `
                    <p>🔓 ${game.title}</p>
                `).join("")}

            </div>
        `;
    } else if (newLevel > oldLevel) {
        unlockMessage = `
            <p class="level-up-message">
                🎊 ¡Subiste al nivel ${newLevel}!
            </p>
        `;
    }

    gameContent.innerHTML = `
        <div class="game-panel result-panel">

            <span class="tag">DESAFÍO FINALIZADO</span>

            <h2>¡Buen trabajo!</h2>

            <p>Has terminado este juego.</p>

            <h1>⭐ ${score} puntos</h1>

            <p>Tu puntuación total es de ${points} puntos.</p>

            <h3>Nivel actual: ${newLevel}</h3>

            ${unlockMessage}

            <button
                class="next-button"
                onclick="showHome()">
                Volver a los juegos →
            </button>

        </div>
    `;

    gameScore.textContent = `⭐ ${score} puntos`;
}


// ==========================================
// 23. ACTUALIZAR ESTADÍSTICAS Y NIVEL
// ==========================================

function updateStats() {
    const level = getLevel();

    const pointsInLevel = points % 100;
    const pointsNeeded = 100 - pointsInLevel;

    document.getElementById("headerPoints").textContent = points;
    document.getElementById("gamesPlayed").textContent = gamesPlayed;
    document.getElementById("totalPoints").textContent = points;
    document.getElementById("userLevel").textContent = level;

    // Mostrar el nombre del usuario en el título del progreso.
    document.getElementById("progressTitle").textContent =
        currentUser ? currentUser.name : "Mi progreso";

    document.getElementById("progressLevel").textContent =
        `Nivel ${level}`;

    document.getElementById("progressDescription").textContent =
        level === 1 ? "Principiante" :
        level < 5 ? "Aprendiz" :
        level < 10 ? "Intermedio" :
        level < 30 ? "Avanzado" :
        level < 50 ? "Experto" : "Maestro";

    document.getElementById("progressPoints").textContent =
        `${pointsInLevel} / 100 puntos`;

    document.getElementById("progressFill").style.width =
        `${pointsInLevel}%`;

    document.getElementById("nextLevel").textContent =
        `Te faltan ${pointsNeeded} puntos para el siguiente nivel.`;

    updateGameCards();
}


// ==========================================
// 24. VOLVER A LA PÁGINA PRINCIPAL
// ==========================================

function showHome() {

    // Detener cualquier cronómetro activo.
    clearInterval(currentTimer);
    currentTimer = null;

    // Evitar que temporizadores pendientes
    // continúen modificando el juego abandonado.
    gameFinished = true;

    // Quitar el tema visual del minijuego.
    clearGameTheme();

    // Ocultar el juego y mostrar la página principal.
    gameArea.classList.add("hidden");
    document.querySelector("main").classList.remove("hidden");

    // Actualizar los candados de los juegos.
    updateGameCards();

    // Regresar al comienzo de la página.
    window.scrollTo(0, 0);
}


// ==========================================
// 25. NAVEGACIÓN DE LA PÁGINA
// ==========================================

function navigateToSection(sectionId) {

    if (!currentUser) return;

    // Si estamos dentro de un minijuego,
    // primero regresamos a la página principal.
    if (!gameArea.classList.contains("hidden")) {
        showHome();
    }

    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// ==========================================
// 26. INICIAR EL SISTEMA
// ==========================================

initializeAuth();
