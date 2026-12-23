/* =========================================
   PORTFOLIO WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   01. DARK AND LIGHT THEME
========================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Read previously saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply theme

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );


    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "◐";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Default theme is light

applyTheme(
    savedTheme === "dark" ? "dark" : "light"
);


// Change theme on click

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");


    const newTheme =
        currentTheme === "dark" ? "light" : "dark";


    applyTheme(newTheme);


    // Save selected theme

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

});



/* =========================================
   02. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navigationItems = navLinks.querySelectorAll("a");


// Open and close navigation

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");


    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );


    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );

});


// Close menu after selecting a section

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");


        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );


        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (navLinks.classList.contains("active")) {

            navLinks.classList.remove("active");


            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );


            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );


            menuToggle.focus();

        }

    }

});



/* =========================================
   03. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");


// Detect reduced motion settings

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion) {

    // Display all content without animation

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

} else {

    // Create intersection observer

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    // Observe every reveal element

    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

}



/* =========================================
   04. SMOOTH SCROLLING
========================================= */

const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
);


internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetElement = document.querySelector(targetId);


        if (targetElement) {

            event.preventDefault();


            targetElement.scrollIntoView({

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth",

                block: "start"

            });


            // Update browser address

            history.pushState(
                null,
                "",
                targetId
            );

        }

    });

});



/* =========================================
   05. PROFILE IMAGE FALLBACK
========================================= */

const profileImage = document.getElementById("profileImage");


profileImage.addEventListener("error", function () {

    profileImage.style.display = "none";

    profileImage.parentElement.style.backgroundColor =
        "var(--surface)";

});



/* =========================================
   06. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();



/* =========================================
   07. END OF JAVASCRIPT
========================================= */