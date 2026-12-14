/**
 * Iframe embed bridge for guidotorres.mx/tools/
 *
 * - Activates transparent embed mode when `?embed=1` is present
 * - Automatically sends `{ type: "util-resize", id, height }` to the parent window
 *   whenever content height changes (via ResizeObserver + window resize)
 * - Provides a clipboard helper with inline button feedback
 */
(function (global) {
  let utilId = "util-template";
  let rafId = null;
  let lastHeight = 0;

  const isEmbed =
    new URLSearchParams(global.location.search).get("embed") === "1";

  if (isEmbed && global.document && global.document.body) {
    global.document.body.classList.add("is-embed");
  }

  const getContentRoot = () =>
    global.document.querySelector(".util-wrap") || global.document.body;

  const postHeightNow = () => {
    rafId = null;
    if (!global.parent || global.parent === global) return;
    const root = getContentRoot();
    if (!root) return;
    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height <= 0 || height === lastHeight) return;
    lastHeight = height;
    global.parent.postMessage(
      {
        type: "util-resize",
        id: utilId,
        height,
      },
      "*"
    );
  };

  const notifyHeight = () => {
    if (rafId !== null) return;
    rafId = global.requestAnimationFrame(postHeightNow);
  };

  const init = (options = {}) => {
    if (options.id) {
      utilId = String(options.id);
    }

    if (isEmbed && global.document.body) {
      global.document.body.classList.add("is-embed");
    }

    const root = getContentRoot();
    if ("ResizeObserver" in global && root) {
      const ro = new ResizeObserver(notifyHeight);
      ro.observe(root);
    }

    global.addEventListener("resize", notifyHeight);
    if (global.document.fonts && global.document.fonts.ready) {
      global.document.fonts.ready.then(notifyHeight);
    }

    notifyHeight();
  };

  const copyText = async (text, buttonEl) => {
    if (!text) return false;
    try {
      await global.navigator.clipboard.writeText(text);
      if (buttonEl) {
        const prev = buttonEl.textContent;
        buttonEl.textContent = "Copied!";
        global.setTimeout(() => {
          buttonEl.textContent = prev;
        }, 1100);
      }
      return true;
    } catch {
      return false;
    }
  };

  global.UtilEmbed = {
    isEmbed,
    init,
    notifyHeight,
    copyText,
  };
})(window);
