/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


document
  .querySelectorAll(".reveal")
  .forEach((element) => {
    observer.observe(element);
  });



/* =========================
   MOBILE MENU
========================= */

const menu = document.querySelector(".menu");

const nav = document.querySelector("nav");


menu.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menu.setAttribute(
    "aria-expanded",
    isOpen
  );

});



/* =========================
   CLOSE MENU AFTER CLICK
========================= */

document
  .querySelectorAll("nav a")
  .forEach((link) => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menu.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });



/* =========================
   CLOSE MENU ON RESIZE
========================= */

window.addEventListener("resize", () => {

  if (window.innerWidth > 800) {

    nav.classList.remove("open");

    menu.setAttribute(
      "aria-expanded",
      "false"
    );

  }

});