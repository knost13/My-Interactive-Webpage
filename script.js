let score = 0;

const scoreEl = document.getElementById("score");
const addButtonEl = document.getElementById("clicker");
const resetButtonEl = document.getElementById("reset");

addButtonEl.addEventListener("click", () => {
  score += 1;
  scoreEl.textContent = score;
});

resetButtonEl.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = score;
});
