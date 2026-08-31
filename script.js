/* =========================================================
   GREESHMA MG - PORTFOLIO JAVASCRIPT
   Theme Toggle + Mobile Navigation + Contact Form
   ========================================================= */


/* =========================================================
   1. DARK / LIGHT MODE
   ========================================================= */

const themeButtons =
    document.querySelectorAll(".theme-toggle");


function getSavedTheme() {

    return localStorage.getItem("portfolio-theme");

}


function getPreferredTheme() {

    const savedTheme = getSavedTheme();

    if (savedTheme) {
        return savedTheme;
    }

    return window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches
        ? "dark"
        : "light";

}


function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    const isDark =
        theme === "dark";


    themeButtons.forEach((button) => {

        button.textContent =
            isDark ? "☀️" : "🌙";

        button.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        button.setAttribute(
            "title",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    });

}


/* Apply theme immediately */

applyTheme(
    getPreferredTheme()
);


/* Theme button click */

themeButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const currentTheme =
                document.documentElement.getAttribute(
                    "data-theme"
                );

            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";


            applyTheme(newTheme);

            localStorage.setItem(
                "portfolio-theme",
                newTheme
            );

        }
    );

});


/* =========================================================
   2. MOBILE NAVIGATION
   ========================================================= */

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navLinks.classList.toggle(
                    "is-open"
                );


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );


            menuToggle.textContent =
                isOpen ? "✕" : "☰";

        }
    );


    /* Close menu after clicking a link */

    navLinks
        .querySelectorAll("a")
        .forEach((link) => {

            link.addEventListener(
                "click",
                () => {

                    navLinks.classList.remove(
                        "is-open"
                    );

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                    menuToggle.textContent = "☰";

                }
            );

        });

}


/* =========================================================
   3. CONTACT FORM
   ========================================================= */

const contactForm =
    document.querySelector("#contact-form");

const formStatus =
    document.querySelector("#form-status");


if (contactForm && formStatus) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            formStatus.textContent =
                "Thank you! Your message has been received.";


            contactForm.reset();

        }
    );

}