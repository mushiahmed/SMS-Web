(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#demo-request-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const message = [
        "Hello! I would like to request a demonstration of the School Management System.",
        "",
        "Name: " + (data.get("name") || ""),
        "School / Institution: " + (data.get("school") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Role: " + (data.get("role") || ""),
        "Interested in: " + (data.get("message") || "A general product demonstration.")
      ].join("\n");
      const url = "https://wa.me/923333385676?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
      const status = form.querySelector(".form-message");
      if (status) {
        status.textContent = "WhatsApp opened with your enquiry. Review the message and press Send in WhatsApp to complete your request.";
        status.style.display = "block";
        status.style.color = "#27815f";
      }
    });
  }
})();