const osForm = document.getElementById("os-form");
const quizForm = document.getElementById("quiz-form");
const quizQuestions = document.getElementById("quiz-questions");
const quizResult = document.getElementById("quiz-result");
let currentShortcuts = [];
let currentOS = null;

function shuffle(arr) {
  return arr
    .map((v) => [Math.random(), v])
    .sort((a, b) => a[0] - b[0])
    .map((v) => v[1]);
}

function getWrongAnswers(correctKey, os) {
  let pool = [];
  if (os === "Windows") pool = allShortcutKeysWindows;
  else if (os === "Linux") pool = allShortcutKeysLinux;
  else if (os === "Mac") pool = allShortcutKeysMac;

  pool = pool.filter((k) => k !== correctKey);
  return shuffle(pool).slice(0, 3);
}

function getRandomShortcuts(os, n = 5) {
  let list = [];
  if (os === "Windows") list = shortcutsWindows;
  else if (os === "Mac") list = shortcutsMac;
  else if (os === "Linux") list = shortcutsLinux;
  else return [];

  const shuffled = shuffle(list);
  return shuffled.slice(0, n);
}

function renderQuiz(shortcuts, os) {
  quizQuestions.innerHTML = "";
  shortcuts.forEach((sc, idx) => {
    const wrong = getWrongAnswers(sc.keys, os);
    const allAnswers = shuffle([sc.keys, ...wrong]);
    const qDiv = document.createElement("div");
    qDiv.className = "mb-4 p-3 border rounded bg-light";
    qDiv.innerHTML = `
        <div class="mb-2"><strong>Pitanje ${idx + 1}:</strong> ${
      sc.description
    }</div>
        ${allAnswers
          .map(
            (ans, i) => `
          <div class="form-check">
            <input class="form-check-input" type="radio" name="q${idx}" id="q${idx}a${i}" value="${ans}" required>
            <label class="form-check-label" for="q${idx}a${i}">${ans}</label>
          </div>
        `
          )
          .join("")}
      `;
    quizQuestions.appendChild(qDiv);
  });
}

document.getElementById("start-quiz-btn").onclick = function () {
  const os = document.getElementById("os-select").value;
  if (!os) return;
  currentOS = os;
  currentShortcuts = getRandomShortcuts(os, 5);
  renderQuiz(currentShortcuts, os);
  osForm.classList.add("d-none");
  quizForm.classList.remove("d-none");
};

quizForm.onsubmit = function (e) {
  e.preventDefault();
  let correct = 0;
  currentShortcuts.forEach((sc, idx) => {
    const selected = quizForm.querySelector(`input[name='q${idx}']:checked`);
    if (selected && selected.value === sc.keys) correct++;
  });
  let msg = `<div class='display-5 fw-bold mb-2'>${correct}/5</div>`;
  if (correct === 5)
    msg += "<div class='text-success fw-bold fs-4 mb-2'>Majstor si!</div>";
  else if (correct === 4)
    msg +=
      "<div class='text-primary fw-bold fs-5 mb-2'>Skoro si majstor!</div>";
  else if (correct === 3)
    msg +=
      "<div class='text-warning fw-bold fs-5 mb-2'>Može to još bolje!</div>";
  else
    msg +=
      "<div class='text-danger fw-bold fs-5 mb-2'>Dođite na sljedeći rok!</div>";
  quizResult.innerHTML = msg;
  quizResult.classList.remove("d-none");
  quizForm.classList.add("d-none");

  if (!document.getElementById("quiz-restart-btn")) {
    const restartBtn = document.createElement("button");
    restartBtn.id = "quiz-restart-btn";
    restartBtn.className = "btn btn-secondary mt-3";
    restartBtn.textContent = "Ponovi kviz";
    restartBtn.onclick = function () {
      quizResult.classList.add("d-none");
      osForm.classList.remove("d-none");
    };
    quizResult.appendChild(restartBtn);
  }
};
