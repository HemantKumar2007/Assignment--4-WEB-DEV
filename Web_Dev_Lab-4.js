 const quizQuestions = [
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "CSS stands for?", answer: "cascading style sheets" },
    { question: "JavaScript is a?", answer: "programming language" },
    { question: "What tag creates a paragraph?", answer: "p" },
    { question: "Browser console mein code run kaise karte hain?", answer: "paste and enter" }
];

function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);
        userAnswer = userAnswer ? userAnswer.toLowerCase().trim() : "";
        let correctAnswer = quizQuestions[i].answer.toLowerCase().trim();
        
        if (userAnswer === correctAnswer) {
            score++;
            alert("Correct! ✅");
        } else {
            alert(`Wrong! ❌ Correct answer: ${quizQuestions[i].answer}`);
        }
    }
    alert(`Quiz complete! Your score: ${score}/${quizQuestions.length}`);
}

// Quiz start karne ke liye:
runQuiz();
