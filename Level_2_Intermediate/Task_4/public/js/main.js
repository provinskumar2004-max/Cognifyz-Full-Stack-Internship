document.addEventListener("DOMContentLoaded", function () {

    // Get Form Elements
    const form = document.getElementById("registrationForm");

    const name = document.getElementById("name");

    const email = document.getElementById("email");

    const password = document.getElementById("password");

    const confirmPassword = document.getElementById("confirmPassword");

    const terms = document.getElementById("terms");

    const strengthBar = document.getElementById("strengthBar");

    const strengthText = document.getElementById("strengthText");


    // Password Rules
    const rules = {
        length: document.getElementById("lengthRule"),
        upper: document.getElementById("upperRule"),
        lower: document.getElementById("lowerRule"),
        number: document.getElementById("numberRule"),
        special: document.getElementById("specialRule")
    };


    // Password Strength Function
    function checkPassword(value) {

        const checks = {
            length: value.length >= 8,
            upper: /[A-Z]/.test(value),
            lower: /[a-z]/.test(value),
            number: /[0-9]/.test(value),
            special: /[@$!%*?&]/.test(value)
        };

        let score = 0;

        Object.keys(checks).forEach(function (key) {

            if (checks[key]) {
                score++;

                rules[key].classList.add("valid");

                rules[key].textContent =
                    "✓ " + rules[key].textContent.substring(2);

            } else {

                rules[key].classList.remove("valid");

                rules[key].textContent =
                    "✗ " + rules[key].textContent.substring(2);
            }

        });


        // Update Strength Bar
        strengthBar.style.width = (score * 20) + "%";

        if (score <= 2) {

            strengthBar.style.background = "#dc3545";

            strengthText.textContent = "Weak Password";

        } else if (score <= 4) {

            strengthBar.style.background = "#ffc107";

            strengthText.textContent = "Medium Password";

        } else {

            strengthBar.style.background = "#198754";

            strengthText.textContent = "Strong Password";

        }

        return score === 5;
    }


    // Live Password Validation
    password.addEventListener("input", function () {

        checkPassword(password.value);

    });


    // Confirm Password Validation
    confirmPassword.addEventListener("input", function () {

        const error = document.getElementById("confirmError");

        if (password.value !== confirmPassword.value) {

            error.textContent = "Passwords do not match!";

        } else {

            error.textContent = "Passwords match!";

            error.style.color = "#198754";

        }

    });


    // Name Validation
    name.addEventListener("input", function () {

        const error = document.getElementById("nameError");

        if (name.value.trim().length < 3) {

            error.textContent = "Name must contain at least 3 characters.";

        } else {

            error.textContent = "";

        }

    });


    // Email Validation
    email.addEventListener("input", function () {

        const error = document.getElementById("emailError");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value)) {

            error.textContent = "Please enter a valid email.";

        } else {

            error.textContent = "";

        }

    });


    // Form Submit Validation
    form.addEventListener("submit", function (event) {

        let isValid = true;

        const nameError = document.getElementById("nameError");

        const emailError = document.getElementById("emailError");

        const confirmError = document.getElementById("confirmError");


        // Name
        if (name.value.trim().length < 3) {

            nameError.textContent = "Enter at least 3 characters.";

            isValid = false;

        }


        // Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value)) {

            emailError.textContent = "Enter a valid email address.";

            isValid = false;

        }


        // Password
        if (!checkPassword(password.value)) {

            alert("Please create a strong password!");

            isValid = false;

        }


        // Confirm Password
        if (password.value !== confirmPassword.value) {

            confirmError.textContent = "Passwords do not match!";

            isValid = false;

        }


        // Terms
        if (!terms.checked) {

            alert("Please accept Terms and Conditions!");

            isValid = false;

        }


        // Prevent Submission
        if (!isValid) {

            event.preventDefault();

        }

    });


    console.log("Smart Registration System Loaded Successfully!");

});