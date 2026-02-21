(() => {
  const ANIMATION_DURATION_MS = 1300;

  let currentAnimationTimeout = null;

  function clearCurrentAnimation(layer) {
    if (!layer) return;
    layer.innerHTML = "";
    layer.dataset.activeAnimation = "";
    if (currentAnimationTimeout) {
      clearTimeout(currentAnimationTimeout);
      currentAnimationTimeout = null;
    }
  }

  function triggerConfetti(layer, centerX, centerY) {
    const colors = ["#f97316", "#22c55e", "#3b82f6", "#eab308", "#ec4899"];
    const pieces = 80;

    for (let i = 0; i < pieces; i += 1) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${centerX + (Math.random() * 160 - 80)}px`;
      piece.style.top = `${centerY + (Math.random() * 40 - 20)}px`;
      piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty(
        "--confetti-x",
        `${Math.random() * 220 - 110}px`,
      );
      piece.style.setProperty(
        "--confetti-rotation",
        `${Math.random() * 260 - 130}deg`,
      );
      layer.appendChild(piece);
    }

    layer.dataset.activeAnimation = "confetti";
  }

  function triggerPopper(layer, centerX, centerY) {
    const colors = ["#fde047", "#fb7185", "#38bdf8", "#a855f7"];
    const bursts = 26;

    for (let i = 0; i < bursts; i += 1) {
      const burst = document.createElement("div");
      burst.className = "popper-burst";
      burst.style.left = `${centerX}px`;
      burst.style.top = `${centerY}px`;
      burst.style.background = colors[i % colors.length];

      const angle = (i / bursts) * Math.PI * 2;
      const distance = 60 + Math.random() * 40;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance * -1.1;
      burst.style.setProperty("--burst-x", `${x}px`);
      burst.style.setProperty("--burst-y", `${y}px`);

      layer.appendChild(burst);
    }

    layer.dataset.activeAnimation = "popper";
  }

  function triggerGlowBurst(layer, centerX, centerY) {
    const ring = document.createElement("div");
    ring.className = "glow-ring";
    ring.style.left = `${centerX}px`;
    ring.style.top = `${centerY}px`;
    layer.appendChild(ring);

    layer.dataset.activeAnimation = "glow";
  }

  function triggerRandomAnimation(targetElement) {
    const layer = document.getElementById("animation-layer");
    if (!layer || !targetElement) return;

    clearCurrentAnimation(layer);

    const rect = targetElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const roll = Math.random();
    if (roll < 1 / 3) {
      triggerConfetti(layer, centerX, centerY);
    } else if (roll < 2 / 3) {
      triggerPopper(layer, centerX, centerY);
    } else {
      triggerGlowBurst(layer, centerX, centerY);
    }

    currentAnimationTimeout = window.setTimeout(() => {
      clearCurrentAnimation(layer);
    }, ANIMATION_DURATION_MS);
  }

  function updateGreetingText(text) {
    const outputEl = document.getElementById("greeting-output");
    if (!outputEl) return;
    outputEl.classList.remove("greeting-text--visible");

    const trimmed = text.trim();
    if (!trimmed) {
      outputEl.textContent = "";
      return;
    }

    outputEl.textContent = `Hello ${trimmed}!`;
    // force reflow for animation restart
    void outputEl.offsetWidth;
    outputEl.classList.add("greeting-text--visible");
  }

  function handleGreetClick() {
    const input = document.getElementById("name-input");
    const button = document.getElementById("greet-btn");
    if (!input || !button) return;

    const name = input.value || "";
    updateGreetingText(name);
    triggerRandomAnimation(button);
  }

  function wireInteractions() {
    const button = document.getElementById("greet-btn");
    const input = document.getElementById("name-input");
    if (!button || !input) return;

    button.addEventListener("click", handleGreetClick);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleGreetClick();
      }
    });
  }

  function initGreetingApp() {
    wireInteractions();
  }

  if (typeof window !== "undefined" && document.readyState !== "loading") {
    initGreetingApp();
  } else if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", initGreetingApp);
  }

  if (typeof window !== "undefined") {
    window.__greetingApp = {
      initGreetingApp,
      updateGreetingText,
      triggerRandomAnimation,
    };
  }
})();

