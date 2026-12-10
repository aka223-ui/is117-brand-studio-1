const quiz = document.querySelector("#trivia-quiz");
const questions = [...quiz.querySelectorAll("fieldset")];
const score = document.querySelector("#trivia-score");

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  let correct = 0;
  for (const question of questions) {
    const choice = question.querySelector("input:checked");
    const feedback = question.querySelector(".trivia-feedback");
    if (choice.value === question.dataset.answer) {
      correct += 1;
      feedback.querySelector("strong").textContent = "Correct.";
    } else {
      feedback.querySelector("strong").textContent = "Close!";
    }
    feedback.hidden = false;
  }
  score.textContent = `You got ${correct} out of ${questions.length} correct. Read the explanations above.`;
  score.focus();
});

function clearResults() {
  score.textContent = "";
  for (const question of questions) {
    question.querySelector(".trivia-feedback").hidden = true;
  }
}

quiz.addEventListener("change", clearResults);
quiz.addEventListener("reset", clearResults);
