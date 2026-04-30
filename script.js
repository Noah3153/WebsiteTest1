const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const contactForm = document.querySelector(".contact-form");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Danke! Das Demo-Formular hat keinen echten Versand.");
  });
}
