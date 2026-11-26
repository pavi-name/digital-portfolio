
/* =====================================
   PAVITHRA PORTFOLIO - JAVASCRIPT
   ===================================== */

// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}

// Close menu when clicking a navigation link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// 2. ACTIVE NAVIGATION HIGHLIGHTING

const sections = document.querySelectorAll("main section");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


// 4. BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

function handleScroll() {

    // Update active navigation
    updateActiveNavigation();

    // Show or hide back to top button
    if (backToTop) {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

}

window.addEventListener("scroll", handleScroll);

if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 5. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formStatus.textContent =
                "Please fill in all the fields.";

            return;

        }

        if (message.length < 10) {

            formStatus.textContent =
                "Please enter a message with at least 10 characters.";

            return;

        }

        formStatus.textContent =
            "Your details are valid! This demo form does not send emails. A backend or form service is required.";

        contactForm.reset();

    });

}


// 6. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 7. INITIAL PAGE SETUP

document.addEventListener("DOMContentLoaded", function () {

    updateActiveNavigation();

});

