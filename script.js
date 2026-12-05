

/* ================================
   1. АСУУЛТУУД
================================ */

const questions = [
    {
        category: "Монгол бичиг",
        question: "ᠮᠣᠷᠢ гэдэг үг ямар амьтныг илэрхийлдэг вэ?",
        options: ["Тэмээ", "Морь", "Хонь", "Ямаа"],
        correct: 1
    },
    {
        category: "Монгол бичиг",
        question: "ᠲᠡᠮᠡᠭᠡ гэдэг үг ямар амьтан бэ?",
        options: ["Тэмээ", "Буга", "Тахь", "Зээр"],
        correct: 0
    },
    {
        category: "HTML",
        question: "HTML ямар үүрэгтэй вэ?",
        options: [
            "Вэбсайтын бүтэц үүсгэх",
            "Өнгө өөрчлөх",
            "Өгөгдөл хадгалах",
            "Интернэт холбох"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "CSS-ийг юунд ашигладаг вэ?",
        options: [
            "Тооцоолол хийх",
            "Загвар, өнгө, байрлал тохируулах",
            "Сервер ажиллуулах",
            "Файл татах"
        ],
        correct: 1
    },
    {
        category: "JavaScript",
        question: "JavaScript-ийн гол үүрэг юу вэ?",
        options: [
            "Зөвхөн текст бичих",
            "Зураг хадгалах",
            "Вэбсайтад интерактив үйлдэл нэмэх",
            "HTML устгах"
        ],
        correct: 2
    },
    {
        category: "Улаан номын амьтад",
        question: "Монголын говьд амьдардаг ховор баавгай аль вэ?",
        options: [
            "Хүрэн баавгай",
            "Мазаалай",
            "Цагаан баавгай",
            "Хар баавгай"
        ],
        correct: 1
    },
    {
        category: "Улаан номын амьтад",
        question: "Дэлхийд ховордсон зэрлэг адуу аль вэ?",
        options: ["Хулан", "Тахь", "Илжиг", "Гэрийн адуу"],
        correct: 1
    },
    {
        category: "Улаан номын амьтад",
        question: "Өвөрмөц том хамартай амьтан аль вэ?",
        options: ["Монгол бөхөн", "Аргаль", "Янгир", "Хярс"],
        correct: 0
    },
    {
        category: "Улаан номын амьтад",
        question: "Уулын хад асганд авирах чадвартай амьтан аль вэ?",
        options: [
            "Хавтгай тэмээ",
            "Янгир ямаа",
            "Шивэр халиу",
            "Минж"
        ],
        correct: 1
    },
    {
        category: "Улаан номын амьтад",
        question: "Усанд далан барьдаг амьтан аль вэ?",
        options: ["Булга", "Нохой зээх", "Азийн минж", "Хярс"],
        correct: 2
    }
];


/* ================================
   2. БАГУУД
================================ */

const teams = [
    {
        name: "1-р баг",
        members: ["Саруул", "Эгшиглэн", "Алтантулга", "Ариунболд", "Ичинхорол", "Өнөболд"],
        score: 0
    },
    {
        name: "2-р баг",
        members: ["Сувд-Эрдэнэ", "Бямбажаргал", "Амартүвшин", "Аялгуу", "Маргад", "Солонго"],
        score: 0
    },
    {
        name: "3-р баг",
        members: ["Номундарь", "Нандинцэцэг", "Амин-Эрдэнэ", "Амарбаясгалан", "Мөнхбаатар", "Хадбаатар"],
        score: 0
    },
    {
        name: "4-р баг",
        members: ["Мөнхтэмүүлэн", "Чинхүслэн", "Аминсүлд", "Гисэр", "Нарантунгалаг", "Хосжаргал"],
        score: 0
    },
    {
        name: "5-р баг",
        members: ["Цэцэн-Үжин", "Ончбилэг", "Анхзаяа", "Дөлгөөн", "Оюуномин", "Хулан"],
        score: 0
    },
    {
        name: "6-р баг",
        members: ["Батжаргал", "Батцэцэг", "Анхцэцэг", "Дөлгөөнмөрөн", "Саранцэцэг", "Эмүүжин"],
        score: 0
    }
];


/* ================================
   3. HTML ЭЛЕМЕНТҮҮД
================================ */

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const questionElement = document.getElementById("question");
const categoryElement = document.getElementById("category");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");

const scoreElement = document.getElementById("score");
const finalScoreElement = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

const showTeamScoresBtn = document.getElementById("show-team-scores");
const teamScoresElement = document.getElementById("team-scores");
const teamScoreList = document.getElementById("team-score-list");

const teamSelectSection = document.getElementById("team-select-section");
const teamButtons = document.getElementById("team-buttons");
const finalTeamScores = document.getElementById("final-team-scores");


/* ================================
   4. ТОГЛООМЫН ХУВЬСАГЧ
================================ */

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;

const POINTS_PER_QUESTION = 10;


/* ================================
   5. ТОГЛООМ ЭХЛҮҮЛЭХ
================================ */

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

function startGame() {
    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;

    // Бүх багийн оноог шинэчлэх
    teams.forEach(team => {
        team.score = 0;
    });

    scoreElement.textContent = score;

    teamScoresElement.hidden = true;
    showTeamScoresBtn.textContent = "🏆 Багуудын нийт оноо харах";

    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    updateTeamScores();
    showQuestion();
}


/* ================================
   6. АСУУЛТ ХАРУУЛАХ
================================ */

function showQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = 15;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Асуулт ${currentQuestion + 1} / ${questions.length}`;

    categoryElement.textContent = question.category;
    questionElement.textContent = question.question;

    timerElement.textContent = `⏱ ${timeLeft}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    feedbackElement.innerHTML = "";
    nextBtn.hidden = true;
    teamSelectSection.hidden = true;

    answersElement.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });

    startTimer();
}


/* ================================
   7. ХУГАЦАА
================================ */

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `⏱ ${timeLeft}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}


/* ================================
   8. ХАРИУЛТ ШАЛГАХ
================================ */

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const question = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.correct) {

        score += POINTS_PER_QUESTION;

        scoreElement.textContent = score;

        feedbackElement.innerHTML = `
            <span class="correct-text">
                ✓ Маш сайн! Зөв хариуллаа!
                <br>
                +${POINTS_PER_QUESTION} оноо
            </span>
        `;

        // Зөв хариулсан багийг сонгох
        showTeamSelection();

    } else {

        buttons[selectedIndex].classList.add("wrong");

        feedbackElement.innerHTML = `
            <span class="wrong-text">
                ✕ Буруу хариуллаа!
            </span>
            <br>
            Зөв хариулт:
            <strong>${question.options[question.correct]}</strong>
        `;

        nextBtn.hidden = false;
    }
}


/* ================================
   9. БАГ СОНГОХ
================================ */

function showTeamSelection() {
    teamSelectSection.hidden = false;
    teamButtons.innerHTML = "";

    teams.forEach((team, index) => {
        const button = document.createElement("button");

        button.className = "team-btn";
        button.textContent = team.name;

        button.addEventListener("click", () => {
            givePoints(index);
        });

        teamButtons.appendChild(button);
    });
}

function givePoints(teamIndex) {
    // Нэг асуултын оноог зөвхөн нэг багт өгөх
    if (teamSelectSection.hidden) return;

    teams[teamIndex].score += POINTS_PER_QUESTION;

    teamSelectSection.hidden = true;

    feedbackElement.innerHTML += `
        <br>
        <span class="correct-text">
            🏆 ${teams[teamIndex].name} +10 оноо авлаа!
        </span>
    `;

    updateTeamScores();

    nextBtn.hidden = false;
}


/* ================================
   10. ХУГАЦАА ДУУСАХ
================================ */

function timeUp() {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    feedbackElement.innerHTML = `
        <span class="wrong-text">
            ⏰ Хугацаа дууслаа!
        </span>
        <br>
        Зөв хариулт:
        <strong>${question.options[question.correct]}</strong>
    `;

    nextBtn.hidden = false;
}


/* ================================
   11. БАГИЙН ОНООНЫ САМБАР
================================ */

showTeamScoresBtn.addEventListener("click", () => {
    teamScoresElement.hidden = !teamScoresElement.hidden;

    showTeamScoresBtn.textContent = teamScoresElement.hidden
        ? "🏆 Багуудын нийт оноо харах"
        : "✖ Онооны самбар хаах";

    updateTeamScores();
});

function updateTeamScores() {
    const sortedTeams = teams
        .map((team, index) => ({ ...team, originalIndex: index }))
        .sort((a, b) => b.score - a.score);

    teamScoreList.innerHTML = "";

    sortedTeams.forEach((team, index) => {
        const row = document.createElement("div");

        row.className = "team-score-row";

        row.innerHTML = `
            <span>
                <span class="rank">${index + 1}-р байр</span>
                &nbsp; ${team.name}
            </span>

            <strong>${team.score} оноо</strong>
        `;

        teamScoreList.appendChild(row);
    });
}


/* ================================
   12. ДАРААГИЙН АСУУЛТ
================================ */

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
});


/* ================================
   13. ТОГЛООМ ДУУСАХ
================================ */

function endGame() {
    clearInterval(timerInterval);

    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreElement.textContent =
        `${score} / ${questions.length * POINTS_PER_QUESTION}`;

    if (score === 100) {
        resultMessage.textContent =
            "🏆 Гайхалтай! Бүх асуултад зөв хариуллаа!";
    } else if (score >= 70) {
        resultMessage.textContent = "🔥 Маш сайн үр дүн!";
    } else if (score >= 40) {
        resultMessage.textContent = "👏 Сайн байна!";
    } else {
        resultMessage.textContent =
            "📚 Дахин давтаж, мэдлэгээ нэмэгдүүлээрэй!";
    }

    progressBar.style.width = "100%";

    // Эцсийн багийн оноо
    const sortedTeams = [...teams].sort(
        (a, b) => b.score - a.score
    );

    finalTeamScores.innerHTML = "";

    sortedTeams.forEach((team, index) => {
        const row = document.createElement("div");

        row.className = "team-score-row";

        row.innerHTML = `
            <span>
                <span class="rank">${index + 1}-р байр</span>
                &nbsp; ${team.name}
            </span>

            <strong>${team.score} оноо</strong>
        `;

        finalTeamScores.appendChild(row);
    });
}


