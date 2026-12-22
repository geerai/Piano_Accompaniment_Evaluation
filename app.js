const samples = {
  763: {
    kicker: "SONG 763 · WINDOW 001",
    title: "Similar density, weak harmonic agreement",
    folder: "song-763",
    paired: "23 / 26 bars paired",
    coverage: "88.5%",
    stop: "expected bar count",
    summary: "Note density and onset spacing are close to the reference, but chord-tone use drops sharply. The framework isolates harmonic mismatch even when the rhythmic surface looks plausible.",
    diagnosis: "Rhythm is relatively close; harmony and structural placement diverge.",
    metrics: [
      ["Overall CTR", "96.8%", "44.5%"],
      ["Notes / bar", "14.74", "13.48"],
      ["Mean IOI", "14.53", "13.89"],
      ["Onset Jaccard", "—", "0.645"],
      ["Repetition rate", "69.6%", "52.2%"],
      ["SSM correlation", "—", "−0.041"]
    ]
  },
  300: {
    kicker: "SONG 300 · WINDOW 002",
    title: "Reasonable harmony, different groove and texture",
    folder: "song-300",
    paired: "17 / 21 bars paired",
    coverage: "81.0%",
    stop: "expected bar count",
    summary: "Chord-tone usage is comparatively close, but the generation is much sparser, leaves longer gaps between onsets, and shares few exact onset positions with the reference.",
    diagnosis: "Harmony is the closest dimension; rhythm, density, and repetition pattern differ strongly.",
    metrics: [
      ["Overall CTR", "65.7%", "53.6%"],
      ["Notes / bar", "16.82", "10.65"],
      ["Mean IOI", "20.54", "35.45"],
      ["Onset Jaccard", "—", "0.140"],
      ["Repetition rate", "91.9%", "32.4%"],
      ["SSM correlation", "—", "−0.022"]
    ]
  },
  156: {
    kicker: "SONG 156 · WINDOW 002",
    title: "Context-limited output with excessive repetition",
    folder: "song-156",
    paired: "20 / 28 bars paired",
    coverage: "71.4%",
    stop: "context limit",
    summary: "The generation reaches only part of the requested excerpt. Within paired bars it is denser than the reference, uses far fewer chord tones, and repeats bar-level features much more often.",
    diagnosis: "Coverage, harmony, and internal repetition all flag different parts of the same weak generation.",
    metrics: [
      ["Overall CTR", "97.2%", "45.3%"],
      ["Notes / bar", "12.55", "15.45"],
      ["Mean IOI", "25.26", "24.71"],
      ["Onset Jaccard", "—", "0.524"],
      ["Repetition rate", "33.2%", "89.5%"],
      ["SSM correlation", "—", "0.042"]
    ]
  }
};

const modeLabels = {
  reference: "Reference piano",
  generated: "Generated piano",
  combined: "Condition + generated"
};

let selectedSample = "763";
let selectedMode = "generated";

const player = document.querySelector("#midi-player");
const visualizer = document.querySelector("#midi-visualizer");

function midiPath(sample, mode) {
  return `assets/demos/${sample.folder}/${mode}.mid`;
}

function metricRows(sample) {
  const rows = [
    '<div class="sample-metric head" role="row"><span role="columnheader">Metric</span><span role="columnheader">Reference</span><span role="columnheader">Generated</span></div>'
  ];
  sample.metrics.forEach(([name, reference, generated]) => {
    rows.push(`<div class="sample-metric" role="row"><span role="cell">${name}</span><strong role="cell">${reference}</strong><strong class="gen" role="cell">${generated}</strong></div>`);
  });
  rows.push(`<div class="sample-metric" role="row"><span role="cell">Paired coverage</span><strong role="cell">—</strong><strong class="gen" role="cell">${sample.coverage}</strong></div>`);
  rows.push(`<div class="sample-metric" role="row"><span role="cell">Stop reason</span><strong role="cell">—</strong><strong class="gen" role="cell">${sample.stop}</strong></div>`);
  return rows.join("");
}

function renderSample() {
  const sample = samples[selectedSample];

  document.querySelectorAll(".sample-tab").forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.sample === selectedSample));
  });
  document.querySelectorAll(".mode-tab").forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.mode === selectedMode));
  });

  document.querySelector("#sample-kicker").textContent = sample.kicker;
  document.querySelector("#sample-title").textContent = sample.title;
  document.querySelector("#sample-coverage").textContent = sample.paired;
  document.querySelector("#sample-summary").textContent = sample.summary;
  document.querySelector("#sample-diagnosis").textContent = sample.diagnosis;
  document.querySelector("#sample-metrics").innerHTML = metricRows(sample);

  const path = midiPath(sample, selectedMode);
  document.querySelector("#player-label").textContent = modeLabels[selectedMode];
  const download = document.querySelector("#download-midi");
  download.href = path;
  download.download = `${sample.folder}-${selectedMode}.mid`;
  player.src = path;
  visualizer.src = path;
}

document.querySelectorAll(".sample-tab").forEach((button) => {
  button.addEventListener("click", () => {
    selectedSample = button.dataset.sample;
    renderSample();
  });
});

document.querySelectorAll(".mode-tab").forEach((button) => {
  button.addEventListener("click", () => {
    selectedMode = button.dataset.mode;
    renderSample();
  });
});

function heatColor(value) {
  const low = [232, 241, 237];
  const high = [23, 107, 98];
  const channels = low.map((channel, index) => Math.round(channel + (high[index] - channel) * value));
  return `rgb(${channels.join(",")})`;
}

function matrixValue(row, column) {
  if (row === column) return 1;
  const distance = Math.abs(row - column);
  const nearby = Math.max(0, 1 - distance / 4);
  const phraseEcho = row % 4 === column % 4 ? 0.42 : 0;
  const section = Math.floor(row / 4) === Math.floor(column / 4) ? 0.18 : 0;
  return Math.min(0.94, 0.12 + nearby * 0.3 + phraseEcho + section);
}

const matrixCanvas = document.querySelector("#method-matrix");
if (matrixCanvas) {
  const context = matrixCanvas.getContext("2d");
  const size = 12;
  const cell = matrixCanvas.width / size;
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      context.fillStyle = heatColor(matrixValue(row, column));
      context.fillRect(column * cell, row * cell, cell, cell);
    }
  }
}

renderSample();
