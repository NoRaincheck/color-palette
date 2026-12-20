const $ = (selector) => document.querySelector(selector);
const state = { palettes: [], hue: "all", query: "", sort: "id" };
let copyStatusTimer;
const relationships = [
  ["complementary", "Complementary", "For protagonists and strong separation."],
  ["tonal", "Tonal", "Same family, different register."],
  ["analogous", "Analogous", "Belongs within the surroundings."],
  ["chromatic", "Chromatic isolation", "A selective pull toward the eye."],
];

const swatches = (colors, names = [], label = "Colour swatch") => `<div class="swatches" role="list" aria-label="${label}">${colors.map((color, index) => `<span class="swatch" role="listitem" tabindex="0" data-color="${color}" style="--swatch:${color}" title="${names[index] || color} — click to copy ${color}" aria-label="${names[index] || color} (${color}); click to copy"><b>${color}</b></span>`).join("")}</div>`;
const paletteMeta = (palette) => `<small class="palette-meta" aria-label="${palette.count} colours: ${palette.colors.join(", ")}">${palette.colors.map((color, index) => `<span class="palette-color-swatch" role="button" tabindex="0" data-filter-color="${color}" style="--swatch:${color}" title="Filter by ${color}" aria-label="Filter by ${palette.names[index] || color}"></span>`).join("")}<span>${palette.hue} · ${palette.count} colours</span></small>`;
const renderFilters = () => {
  const hues = [...new Set(state.palettes.map((palette) => palette.hue))].sort();
  $("#filters").innerHTML = ["all", ...hues].map((hue) => `<button class="filter ${state.hue === hue ? "active" : ""}" data-hue="${hue}">${hue === "all" ? "All hues" : hue}</button>`).join("");
  document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => { state.hue = button.dataset.hue; renderFilters(); render(); }));
};
const filtered = () => state.palettes.filter((palette) => {
  const haystack = `${palette.id} ${palette.title} ${palette.hue} ${palette.names.join(" ")} ${palette.colors.join(" ")} ${palette.moods.join(" ")}`.toLowerCase();
  return (state.hue === "all" || palette.hue === state.hue) && haystack.includes(state.query.toLowerCase());
}).sort((a, b) => state.sort === "title" ? a.title.localeCompare(b.title) : state.sort === "count" ? a.count - b.count || a.id - b.id : a.id - b.id);
const render = () => {
  const palettes = filtered();
  $("#result-count").textContent = `${palettes.length} of ${state.palettes.length} plates`;
  $("#palette-grid").innerHTML = palettes.map((palette) => `<button class="palette-card" data-id="${palette.id}"><div class="plate">${String(palette.id).padStart(3, "0")}</div>${swatches(palette.colors, palette.names, `${palette.title} colour swatch`)}<strong>${palette.title}</strong>${paletteMeta(palette)}</button>`).join("") || `<p class="empty">No plates match that search. Try a colour name, hue, hex value, or plate number.</p>`;
  document.querySelectorAll(".palette-card").forEach((card) => card.addEventListener("click", (event) => {
    const color = event.target.closest("[data-filter-color]");
    if (color) {
      event.preventDefault();
      event.stopPropagation();
      state.query = color.dataset.filterColor;
      $("#search").value = state.query;
      render();
      return;
    }
    const swatch = event.target.closest(".swatch[data-color]");
    if (swatch) {
      event.preventDefault();
      event.stopPropagation();
      copySwatch(swatch);
      return;
    }
    openPalette(Number(card.dataset.id));
  }));
  document.querySelectorAll("[data-filter-color]").forEach((color) => color.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    color.click();
  }));
};
const openPalette = (id) => {
  const palette = state.palettes.find((item) => item.id === id);
  $("#dialog-content").innerHTML = `<p class="kicker">PLATE ${String(palette.id).padStart(3, "0")}</p><h2>${palette.title}</h2><p class="dialog-intro">${palette.names.join(" · ")}</p><div class="original">${swatches(palette.colors, palette.names)}</div><div class="relationship-grid">${relationships.map(([key, title, description]) => `<article><h3>${title}</h3><p>${description}</p>${swatches(palette.relationships[key])}</article>`).join("")}</div>`;
  $("#palette-dialog").showModal();
};
const copySwatch = async (swatch) => {
  const color = swatch.dataset.color;
  const status = $("#copy-status");
  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(color);
      } catch {
        // Clipboard API can exist but reject when permission or secure context is unavailable.
        copyWithExecCommand(color);
      }
    } else {
      copyWithExecCommand(color);
    }
    swatch.classList.add("copied");
    swatch.title = `${color} copied to clipboard`;
    if (status) {
      window.clearTimeout(copyStatusTimer);
      status.textContent = `${color} copied to clipboard`;
      status.hidden = false;
    }
    window.setTimeout(() => {
      swatch.classList.remove("copied");
      swatch.title = `${color} — click to copy ${color}`;
      if (status) {
        copyStatusTimer = window.setTimeout(() => { status.hidden = true; }, 1200);
      }
    }, 1200);
  } catch {
    swatch.title = `Unable to copy ${color}`;
    if (status) {
      window.clearTimeout(copyStatusTimer);
      status.textContent = `Unable to copy ${color}`;
      status.hidden = false;
      copyStatusTimer = window.setTimeout(() => { status.hidden = true; }, 1800);
    }
  }
};
const copyWithExecCommand = (color) => {
  const input = document.createElement("textarea");
  input.value = color;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Copy failed");
  } finally {
    input.remove();
  }
};
$("#dialog-content").addEventListener("click", (event) => {
  const swatch = event.target.closest(".swatch[data-color]");
  if (swatch) copySwatch(swatch);
});
$("#dialog-content").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const swatch = event.target.closest(".swatch[data-color]");
  if (!swatch) return;
  event.preventDefault();
  copySwatch(swatch);
});
$("#close-dialog").addEventListener("click", () => $("#palette-dialog").close());
$("#palette-dialog").addEventListener("click", (event) => {
  if (event.target === $("#palette-dialog")) $("#palette-dialog").close();
});
$("#search").addEventListener("input", (event) => { state.query = event.target.value; render(); });
$("#sort").addEventListener("change", (event) => { state.sort = event.target.value; render(); });
fetch("assets/palettes.json").then((response) => response.json()).then((data) => { state.palettes = data.palettes; renderFilters(); render(); });
