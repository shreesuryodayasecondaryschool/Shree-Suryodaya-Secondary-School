
/* =====================================================
   SHREE SURYODAYA SECONDARY SCHOOL
   MAIN APPLICATION SCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------
     CURRENT YEAR
  -------------------------------- */

  const yearElements = document.querySelectorAll("#year");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });


  /* -------------------------------
     SCHOOL NAME
  -------------------------------- */

  const schoolNameElements = document.querySelectorAll("[data-school-name]");

  schoolNameElements.forEach((element) => {
    element.textContent = SCHOOL_NAME;
  });


  /* -------------------------------
     SCHOOL ADDRESS
  -------------------------------- */

  const addressElements = document.querySelectorAll("[data-school-address]");

  addressElements.forEach((element) => {
    element.textContent = SCHOOL_ADDRESS;
  });


  /* -------------------------------
     SMOOTH SCROLL
  -------------------------------- */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  /* -------------------------------
     BACK TO TOP
  -------------------------------- */

  const backToTop = document.querySelector("#backToTop");

  if (backToTop) {

    backToTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  /* -------------------------------
     CURRENT YEAR CONSOLE
  -------------------------------- */

  console.log(
    "Shree Suryodaya Secondary School — Application Loaded"
  );

});
