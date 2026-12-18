
/* =========================================
   RAFAT AMEEN QAHTAN
   GLOBAL WEBSITE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const languageBtn = document.getElementById("languageBtn");
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  // Read saved language
  let currentLanguage = localStorage.getItem("siteLanguage") || "en";

  // Apply language
  function setLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.body.dir = language === "ar" ? "rtl" : "ltr";

    // Translate page content
    document.querySelectorAll("[data-en][data-ar]").forEach(element => {

      const translation = element.getAttribute("data-" + language);

      if (translation !== null) {
        element.innerHTML = translation;
      }

    });

    // Update language button
    if (languageBtn) {
      languageBtn.textContent = language === "en" ? "العربية" : "English";
    }

    // Save language preference
    localStorage.setItem("siteLanguage", language);

    // Update page title when translations are provided
    const titleElement = document.querySelector("title");

    if (titleElement) {
      const translatedTitle = titleElement.getAttribute("data-" + language);

      if (translatedTitle) {
        document.title = translatedTitle;
      }
    }

  }

  // Language switch
  if (languageBtn) {

    languageBtn.addEventListener("click", function () {

      const newLanguage = currentLanguage === "en" ? "ar" : "en";

      setLanguage(newLanguage);

    });

  }

  // Mobile menu
  if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", function () {

      const isOpen = mobileMenu.classList.toggle("open");

      menuBtn.setAttribute("aria-expanded", String(isOpen));

      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuBtn.textContent = isOpen ? "×" : "☰";

    });

    // Close menu after navigation
    mobileMenu.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", function () {

        mobileMenu.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

      });

    });

  }

  // Automatic copyright year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Apply saved language
  setLanguage(currentLanguage);

});
