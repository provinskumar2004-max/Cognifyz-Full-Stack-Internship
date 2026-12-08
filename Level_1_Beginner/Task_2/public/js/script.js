const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Clear previous error messages
    document.querySelectorAll("small").forEach(function (error) {
        error.textContent = "";
    });

    // Name validation
    if (name.length < 3) {

        document.getElementById("nameError").textContent =
            "Name must contain at least 3 characters.";

        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";

        isValid = false;
    }

    // Password validation
    if (password.length < 8) {

        document.getElementById("passwordError").textContent =
            "Password must contain at least 8 characters.";

        isValid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {

        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match.";

        isValid = false;
    }

    // Prevent form submission if validation fails
    if (!isValid) {
        event.preventDefault();
    }

});