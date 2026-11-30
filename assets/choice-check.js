document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const feedback = quiz.querySelector("[data-feedback]");
  const options = quiz.querySelectorAll("[data-value]");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => item.setAttribute("aria-pressed", "false"));
      option.setAttribute("aria-pressed", "true");

      const correct = option.dataset.value === quiz.dataset.answer;
      feedback.dataset.state = correct ? "correct" : "incorrect";
      feedback.textContent = correct
        ? quiz.dataset.correctFeedback
        : quiz.dataset.incorrectFeedback;
    });
  });
});
