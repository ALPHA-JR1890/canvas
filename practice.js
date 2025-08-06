const problems = [
    {
        question: "Solve for x: 2x + 3 = 11",
        answer: "4"
    },
    {
        question: "What is the value of y in: y - 7 = 10?",
        answer: "17"
    },
    {
        question: "Simplify: 3(x + 2)",
        answer: "3x+6"
    },
    {
        question: "Factor: x^2 - 9",
        answer: "(x+3)(x-3)"
    },
    {
        question: "Solve: x/2 = 5",
        answer: "10"
    }
];

let current = 0;

function loadProblem() {
    const area = document.getElementById('practice-area');
    const feedback = document.getElementById('feedback');
    feedback.textContent = '';
    area.innerHTML = `
        <p><strong>${problems[current].question}</strong></p>
        <input type="text" id="user-answer" placeholder="Your answer">
        <button onclick="checkAnswer()">Check</button>
    `;
}

window.checkAnswer = function() {
    const userAnswer = document.getElementById('user-answer').value.replace(/\s/g,"").toLowerCase();
    const correct = problems[current].answer.replace(/\s/g,"").toLowerCase();
    const feedback = document.getElementById('feedback');
    if (userAnswer === correct) {
        feedback.textContent = "Correct! 🎉";
        feedback.style.color = "green";
    } else {
        feedback.textContent = `Not quite. The correct answer is: ${problems[current].answer}`;
        feedback.style.color = "red";
    }
};

document.getElementById('next-problem').addEventListener('click', () => {
    current = (current + 1) % problems.length;
    loadProblem();
});

window.onload = loadProblem;