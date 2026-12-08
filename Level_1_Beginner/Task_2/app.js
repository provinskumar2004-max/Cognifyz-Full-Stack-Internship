const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home route
app.get("/", (req, res) => {
    res.render("index");
});

// Registration form submission
app.post("/submit", (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    // Empty field validation
    if (!name || !email || !password || !confirmPassword) {
        return res.status(400).send("All fields are required!");
    }

    // Name validation
    if (name.trim().length < 3) {
        return res.status(400).send("Name must contain at least 3 characters.");
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).send("Please enter a valid email address.");
    }

    // Password validation
    if (password.length < 8) {
        return res.status(400).send("Password must contain at least 8 characters.");
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        return res.status(400).send("Passwords do not match!");
    }

    // Successful registration
    res.render("success", {
        name: name.trim(),
        email: email
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});