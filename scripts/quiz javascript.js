const questions = [
    {
        question: "Каква е целта на терористите (T)?",
        options: ["Да спасят заложници", "Да поставят и защитят бомбата", "Да унищожат всички карти", "Да купят най-скъпото оръжие"],
        correct: 1
    },
    {
        question: "Какво правят контратерористите (CT)?",
        options: ["Защитават обектите или обезвреждат бомбата", "Поставят бомбата", "Само събират пари", "Играят без оръжия"],
        correct: 0
    },
    {
        question: "Коя от тези е снайперска пушка?",
        options: ["AK-47", "M4A1-S", "AWP", "Desert Eagle"],
        correct: 2
    },
    {
        question: "Коя карта е известна с тесните си пространства и тактически битки?",
        options: ["Inferno", "Dust II", "Nuke", "Vertigo"],
        correct: 0
    },
    {
        question: "За какво служат парите, които играчите получават след всеки рунд?",
        options: ["За да се купуват карти", "За оръжия, броня и гранати", "За промяна на отбора", "Не служат за нищо"],
        correct: 1
    }
];

const form = document.getElementById("quiz-form");
const resultBox = document.getElementById("result");

function renderQuiz() {
    form.innerHTML = "";
    resultBox.textContent = "";

    questions.forEach(function (item, i) {
        const box = document.createElement("div");
        box.className = "quiz-question";

        let html = "<h3>" + (i + 1) + ". " + item.question + "</h3>";
        item.options.forEach(function (option, j) {
            html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + option + "</label>";
        });

        box.innerHTML = html;
        form.appendChild(box);
    });
}

function checkQuiz() {
    let score = 0;
    let unanswered = 0;
    const boxes = document.querySelectorAll(".quiz-question");

    questions.forEach(function (item, i) {
        const chosen = form.querySelector('input[name="q' + i + '"]:checked');
        boxes[i].classList.remove("correct", "wrong");

        if (!chosen) {
            unanswered++;
            return;
        }

        if (Number(chosen.value) === item.correct) {
            score++;
            boxes[i].classList.add("correct");
        } else {
            boxes[i].classList.add("wrong");
        }
    });

    if (unanswered > 0) {
        resultBox.textContent = "Моля, отговори на всички въпроси (остават: " + unanswered + ").";
        return;
    }

    let message;
    if (score === questions.length) {
        message = "Отлично! Ти си истински професионалист!";
    } else if (score >= 3) {
        message = "Добър резултат! Още малко и си майстор.";
    } else {
        message = "Прочети отново страниците и опитай пак.";
    }

    resultBox.textContent = "Резултат: " + score + " от " + questions.length + ". " + message;
}

document.getElementById("check-btn").addEventListener("click", checkQuiz);
document.getElementById("reset-btn").addEventListener("click", renderQuiz);

renderQuiz();