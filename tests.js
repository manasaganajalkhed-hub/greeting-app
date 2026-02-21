function recordResult(panel, name, passed, details) {
  const row = document.createElement("div");
  row.className = "test-row";

  const label = document.createElement("span");
  label.className = "test-name";
  label.textContent = name + (details ? ` – ${details}` : "");

  const status = document.createElement("span");
  status.className = "test-status " + (passed
    ? "test-status--pass"
    : "test-status--fail");
  status.textContent = passed ? "PASS" : "FAIL";

  row.appendChild(label);
  row.appendChild(status);
  panel.appendChild(row);
}

function clearPlaceholderRow(panel) {
  while (panel.firstChild) {
    panel.removeChild(panel.firstChild);
  }
}

function runGreetingTests() {
  const panel = document.getElementById("test-panel");
  if (!panel || !window.__greetingApp) return;

  clearPlaceholderRow(panel);

  const { updateGreetingText, triggerRandomAnimation } = window.__greetingApp;
  const input = document.getElementById("name-input");
  const button = document.getElementById("greet-btn");
  const output = document.getElementById("greeting-output");
  const animationLayer = document.getElementById("animation-layer");

  // Test 1: Label and input exist with correct text and placeholder
  try {
    const label = document.querySelector("label[for='name-input']");
    const labelOk = !!label && label.textContent.trim() === "Enter Your Name";
    const placeholderOk =
      input && input.placeholder === "Type your name here";
    recordResult(
      panel,
      "Label and input render correctly",
      labelOk && placeholderOk,
      labelOk && placeholderOk ? "" : "Text or placeholder mismatch",
    );
  } catch (error) {
    recordResult(panel, "Label and input render correctly", false, error);
  }

  // Test 2: Greeting text updates on greet
  try {
    input.value = "Ada";
    button.click();
    const textOk = output.textContent.trim() === "Hello Ada!";
    recordResult(
      panel,
      "Greeting message updates with name",
      textOk,
      textOk ? "" : `Expected "Hello Ada!", got "${output.textContent.trim()}"`,
    );
  } catch (error) {
    recordResult(panel, "Greeting message updates with name", false, error);
  }

  // Test 3: Animation layer gets one animation at a time
  try {
    function fakeRandomSequence(values, fn) {
      const original = Math.random;
      let i = 0;
      Math.random = () => {
        const value = values[i] ?? values[values.length - 1];
        i += 1;
        return value;
      };
      try {
        fn();
      } finally {
        Math.random = original;
      }
    }

    // First animation: confetti path
    fakeRandomSequence([0.0, 0.1, 0.2], () => {
      triggerRandomAnimation(button);
    });
    const firstCount = animationLayer.children.length;

    // Second animation: popper path
    fakeRandomSequence([0.5, 0.6, 0.7], () => {
      triggerRandomAnimation(button);
    });
    const secondCount = animationLayer.children.length;

    const noOverlap = secondCount > 0 && secondCount <= firstCount + 40;
    const activeFlagOk = !!animationLayer.dataset.activeAnimation;

    recordResult(
      panel,
      "Only one animation active at a time",
      noOverlap && activeFlagOk,
      noOverlap && activeFlagOk
        ? ""
        : "Animation children did not reset or active flag missing",
    );
  } catch (error) {
    recordResult(panel, "Only one animation active at a time", false, error);
  }

  // Test 4: Animation cleans up after duration
  try {
    triggerRandomAnimation(button);
    const beforeCount = animationLayer.children.length;

    setTimeout(() => {
      const afterCount = animationLayer.children.length;
      const cleaned = beforeCount > 0 && afterCount === 0;
      recordResult(
        panel,
        "Animations clear after running",
        cleaned,
        cleaned
          ? ""
          : `Expected children to clear, still have ${afterCount}`,
      );
    }, 1600);
  } catch (error) {
    recordResult(panel, "Animations clear after running", false, error);
  }
}

window.addEventListener("load", () => {
  if (window.__greetingApp && window.__greetingApp.initGreetingApp) {
    window.__greetingApp.initGreetingApp();
  }
  setTimeout(runGreetingTests, 400);
});

