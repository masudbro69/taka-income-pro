(() => {
  "use strict";

  const toast = document.getElementById("consoleToast");
  let timeout;

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-console-toast]");
    if (!target) return;
    toast.textContent = target.dataset.consoleToast;
    toast.hidden = false;
    clearTimeout(timeout);
    timeout = window.setTimeout(() => { toast.hidden = true; }, 4800);
  });
})();
