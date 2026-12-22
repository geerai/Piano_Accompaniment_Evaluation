const explorerData = {
  validity: {
    kicker: "QUESTION 01",
    title: "Can the token sequence be trusted?",
    copy: "Strict validation asks whether the output follows the event grammar from start to finish. A playable subset does not make the full sequence valid.",
    value: "0 / 100",
    note: "fully valid sequences"
  },
  harmony: {
    kicker: "QUESTION 02",
    title: "Does the piano follow the supplied chords?",
    copy: "Chord-tone ratio checks whether note onsets belong to the active chord. It is reported overall and separately at the downbeat.",
    value: "42.35%",
    note: "generated overall CTR"
  },
  rhythm: {
    kicker: "QUESTION 03",
    title: "How dense and sustained is the texture?",
    copy: "Notes per bar, gaps between distinct onsets, onset overlap, and duration share describe how often the accompaniment plays and how long notes ring.",
    value: "15.50",
    note: "generated notes per paired bar"
  },
  structure: {
    kicker: "QUESTION 04",
    title: "Where do patterns repeat across bars?",
    copy: "Self-similarity matrices compare every bar with every other bar. Repetition rate summarizes strong off-diagonal matches; correlation compares their locations.",
    value: "70.09%",
    note: "generated high-similarity pairs"
  }
};

const explorerElements = {
  kicker: document.querySelector("#explorer-kicker"),
  title: document.querySelector("#explorer-title"),
  copy: document.querySelector("#explorer-copy"),
  value: document.querySelector("#explorer-value"),
  note: document.querySelector("#explorer-note")
};

document.querySelectorAll(".explorer-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const metric = explorerData[button.dataset.metric];
    document.querySelectorAll(".explorer-tab").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab === button));
    });
    Object.entries(explorerElements).forEach(([key, element]) => {
      element.textContent = metric[key];
    });
  });
});

function similarity(pattern, row, column, size) {
  if (row === column) return 1;
  const distance = Math.abs(row - column);
  const local = Math.max(0, 1 - distance / 3.6);

  if (pattern === "reference") {
    const sectionEcho = row % 6 === column % 6 ? 0.72 : 0;
    const pairedPhrase = Math.floor(row / 3) % 2 === Math.floor(column / 3) % 2 ? 0.34 : 0;
    return Math.min(0.92, 0.15 + local * 0.38 + sectionEcho + pairedPhrase * 0.25);
  }

  const repeatedCell = (row + column) % 3 === 0 ? 0.58 : 0.22;
  const broadBlock = Math.floor(row / 4) === Math.floor(column / 4) ? 0.28 : 0.12;
  return Math.min(0.96, 0.18 + local * 0.22 + repeatedCell + broadBlock);
}

function heatColor(value) {
  const low = [232, 241, 237];
  const high = [23, 107, 98];
  const rgb = low.map((channel, index) => Math.round(channel + (high[index] - channel) * value));
  return `rgb(${rgb.join(",")})`;
}

document.querySelectorAll("canvas.ssm").forEach((canvas) => {
  const context = canvas.getContext("2d");
  const size = 12;
  const cell = canvas.width / size;
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      context.fillStyle = heatColor(similarity(canvas.dataset.pattern, row, column, size));
      context.fillRect(column * cell, row * cell, cell, cell);
    }
  }
});
