(() => {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const headerCta = document.getElementById("headerCta");
  const previewButton = document.getElementById("openModal");
  const modal = document.getElementById("feedbackModal");
  const closeModalButton = document.getElementById("closeModal");
  const modalContent = modal?.querySelector(".modal__content");

  const THEME_KEY = "ui-quality-theme";

  function applyTheme(isDark) {
    body.classList.toggle("dark", isDark);
    body.dataset.theme = isDark ? "dark" : "light";
    if (themeToggle) {
      themeToggle.checked = isDark;
    }
  }

  function restoreTheme() {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored) {
      applyTheme(stored === "dark");
    }
  }

  function persistTheme(isDark) {
    window.localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }

  function openModal() {
    if (!modal) {
      return;
    }
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    const firstFocusable = modal.querySelector("button, [href], input, textarea, select, [tabindex]:not([tabindex='-1'])");
    (firstFocusable || modal).focus();
    document.addEventListener("keydown", handleEscape, { once: false });
  }

  function closeModal() {
    if (!modal) {
      return;
    }
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.removeEventListener("keydown", handleEscape);
    previewButton?.focus();
  }

  function handleEscape(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  function clickOutside(event) {
    if (!modalContent || !modal) {
      return;
    }
    if (event.target === modal && !modalContent.contains(event.target)) {
      closeModal();
    }
  }

  themeToggle?.addEventListener("change", (event) => {
    const checked = event.target.checked;
    applyTheme(checked);
    persistTheme(checked);
  });

  [headerCta, previewButton].forEach((button) => {
    button?.addEventListener("click", openModal);
  });

  closeModalButton?.addEventListener("click", closeModal);
  modal?.addEventListener("click", clickOutside);

  restoreTheme();
})();
