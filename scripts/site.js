document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelectorAll("[data-year]");
  year.forEach((item) => { item.textContent = new Date().getFullYear(); });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      document.body.classList.toggle("menu-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      document.body.classList.remove("menu-open");
    }));
  }

  const stepButtons = [...document.querySelectorAll("[data-network-step]")];
  const panels = [...document.querySelectorAll("[data-network-panel]")];
  const mapNodes = [...document.querySelectorAll("[data-map-node]")];
  const back = document.querySelector("[data-step-back]");
  const next = document.querySelector("[data-step-next]");
  const count = document.querySelector("[data-step-count]");
  if (stepButtons.length) {
    let active = 0;
    const showStep = (index) => {
      active = Math.max(0, Math.min(stepButtons.length - 1, index));
      stepButtons.forEach((button, i) => {
        button.classList.toggle("is-active", i === active);
        button.setAttribute("aria-selected", String(i === active));
      });
      panels.forEach((panel, i) => { panel.hidden = i !== active; });
      mapNodes.forEach((node, i) => node.classList.toggle("active", i <= active));
      if (back) back.disabled = active === 0;
      if (next) {
        next.disabled = active === stepButtons.length - 1;
        next.textContent = active === stepButtons.length - 1 ? "Journey complete ✓" : "Next step →";
      }
      if (count) count.textContent = `Step ${active + 1} of ${stepButtons.length}`;
    };
    stepButtons.forEach((button) => button.addEventListener("click", () => showStep(Number(button.dataset.networkStep))));
    if (back) back.addEventListener("click", () => showStep(active - 1));
    if (next) next.addEventListener("click", () => showStep(active + 1));
  }

  const checks = [...document.querySelectorAll(".check-item input[type='checkbox']")];
  const progressBar = document.querySelector("[data-progress-bar]");
  const progressNumber = document.querySelector("[data-progress-number]");
  const progressText = document.querySelector("[data-progress-text]");
  const updateProgress = () => {
    const done = checks.filter((check) => check.checked).length;
    if (progressBar) progressBar.style.width = `${checks.length ? (done / checks.length) * 100 : 0}%`;
    if (progressNumber) progressNumber.textContent = `${done}/${checks.length}`;
    if (progressText) progressText.textContent = done === checks.length ? "Great start. Keep reviewing these habits over time." : `${done} of ${checks.length} habits checked. This checklist is a reminder, not a security guarantee.`;
  };
  checks.forEach((check) => check.addEventListener("change", updateProgress));

  const quizButtons = [...document.querySelectorAll("[data-quiz-answer]")];
  const feedback = document.querySelector("[data-quiz-feedback]");
  quizButtons.forEach((button) => button.addEventListener("click", () => {
    quizButtons.forEach((item) => item.classList.remove("is-correct", "is-wrong"));
    const correct = button.dataset.quizAnswer === "correct";
    button.classList.add(correct ? "is-correct" : "is-wrong");
    if (feedback) feedback.textContent = correct
      ? "Correct. Verify through a trusted channel and use the service’s known website address."
      : "Not the safest choice. Don’t use an unexpected link or disclose your password; verify independently first.";
  }));
});
