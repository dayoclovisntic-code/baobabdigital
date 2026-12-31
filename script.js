
// BAOBAB DIGITAL - SCRIPT PRINCIPAL

document.addEventListener("DOMContentLoaded", () => {

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const themeBtn = document.getElementById("themeBtn");
  const topBtn = document.getElementById("topBtn");
  const contactForm = document.getElementById("contactForm");

  // MENU MOBILE

  menuBtn.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", opened);
    menuBtn.setAttribute(
      "aria-label",
      opened ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // MODE SOMBRE

  try {
    if (localStorage.getItem("baobab-theme") === "dark") {
      document.body.classList.add("dark");
    }
  } catch (error) {
    console.log("Préférence de thème indisponible.");
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    try {
      localStorage.setItem(
        "baobab-theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
    } catch (error) {
      console.log("Impossible de sauvegarder le thème.");
    }
  });

  // ANNÉE AUTOMATIQUE

  document.getElementById("year").textContent =
    new Date().getFullYear();

  // FILTRES DU PORTFOLIO

  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");

  filters.forEach(button => {

    button.addEventListener("click", () => {

      filters.forEach(filter => {
        filter.classList.remove("active");
      });

      button.classList.add("active");

      const category = button.dataset.filter;

      projects.forEach(project => {

        const visible =
          category === "all" ||
          project.dataset.category === category;

        project.classList.toggle("hidden", !visible);

        if (visible) {
          project.classList.add("show");
        }

      });

    });

  });

  // BOUTON RETOUR EN HAUT

  function updateTopButton() {
    topBtn.classList.toggle("visible", window.scrollY > 400);
  }

  window.addEventListener("scroll", updateTopButton, {
    passive: true
  });

  updateTopButton();

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ANIMATIONS AU DÉFILEMENT

  const animatedElements = document.querySelectorAll(
    ".section-heading, .about-text, .service-card, .project, .process-grid > div, .contact-grid"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {

    animatedElements.forEach(element => {
      element.classList.add("show");
    });

  } else {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -35px 0px"
    });

    animatedElements.forEach((element, index) => {

      element.classList.add("reveal");

      if (element.classList.contains("project")) {
        element.style.transitionDelay =
          (index % 3) * 100 + "ms";
      }

      observer.observe(element);

    });

  }

  // FORMULAIRE WHATSAPP

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !subject || !message) {
      return;
    }

    const whatsappMessage =
      "Bonjour BAOBAB DIGITAL.\n\n" +
      "Nom : " + name + "\n" +
      "Sujet : " + subject + "\n" +
      "Message : " + message;

    const url =
      "https://wa.me/22673390711?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(url, "_blank", "noopener");

  });

});
