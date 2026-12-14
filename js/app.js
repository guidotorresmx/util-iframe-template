(function () {
  // TODO: Replace with your unique utility slug (must match the `id` in guidotorresmx.github.io/js/tools.js)
  const UTIL_ID = "my-util";

  const inputEl = document.getElementById("util-input");
  const modeEl = document.getElementById("util-mode");
  const errEl = document.getElementById("util-err");
  const outputEl = document.getElementById("util-output");
  const metaLengthEl = document.getElementById("util-meta-length");
  const metaModeEl = document.getElementById("util-meta-mode");
  const presetsEl = document.getElementById("util-presets");
  const copyBtn = document.getElementById("util-copy");

  const transform = (raw, mode) => {
    if (!raw) return "";
    if (mode === "upper") return raw.toUpperCase();
    if (mode === "lower") return raw.toLowerCase();
    if (mode === "slug") {
      return raw
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    return raw;
  };

  const render = () => {
    const raw = inputEl.value;
    const mode = modeEl.value;
    const result = transform(raw, mode);

    errEl.textContent = "";
    inputEl.classList.remove("is-invalid");

    outputEl.textContent = result || "—";
    metaLengthEl.textContent = `${result.length} chars`;
    metaModeEl.textContent = modeEl.options[modeEl.selectedIndex].text;

    if (window.UtilEmbed) {
      window.UtilEmbed.notifyHeight();
    }
  };

  inputEl.addEventListener("input", render);
  modeEl.addEventListener("change", render);

  presetsEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".util-chip");
    if (!btn) return;
    inputEl.value = btn.dataset.sample || "";
    if (btn.dataset.mode) {
      modeEl.value = btn.dataset.mode;
    }
    presetsEl.querySelectorAll(".util-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip === btn);
    });
    render();
  });

  copyBtn.addEventListener("click", () => {
    const text = outputEl.textContent;
    if (!text || text === "—") return;
    if (window.UtilEmbed) {
      window.UtilEmbed.copyText(text, copyBtn);
    }
  });

  if (window.UtilEmbed) {
    window.UtilEmbed.init({ id: UTIL_ID });
  }
  render();
})();
