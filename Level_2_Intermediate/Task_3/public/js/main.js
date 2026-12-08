// Website Loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("SkillUp Website Loaded Successfully!");

    // Navbar auto close on mobile after clicking a link
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992 &&
                navbarCollapse.classList.contains("show")) {

                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
                bsCollapse.hide();

            }

        });

    });

    // Contact Form Validation
    const contactForm = document.querySelector("form");

    contactForm.addEventListener("submit", function (event) {

        const name = document.querySelector('input[name="name"]').value.trim();

        const email = document.querySelector('input[name="email"]').value.trim();

        const message = document.querySelector('textarea[name="message"]').value.trim();

        if (!name || !email || !message) {

            event.preventDefault();

            alert("Please fill in all fields!");

            return;
        }

        alert("Your message is being submitted!");

    });

});