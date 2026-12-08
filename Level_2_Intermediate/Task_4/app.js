const express = require("express");
const path = require("path");

const app = express();
const PORT = 3004;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Temporary user storage
const users = [];

// Home Route
app.get("/", (req, res) => {
    res.render("index", { error: null });
});

// Registration Route
app.post("/register", (req, res) => {

    const { name, email, password, confirmPassword } = req.body;

    // Empty field validation
    if (!name || !email || !password || !confirmPassword) {
        return res.status(400).render("index", {
            error: "All fields are required!"
        });
    }

    // Name validation
    if (name.trim().length < 3) {
        return res.status(400).render("index", {
            error: "Name must contain at least 3 characters!"
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).render("index", {
            error: "Please enter a valid email address!"
        });
    }

    // Password validation
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
        return res.status(400).render("index", {
            error: "Password must contain 8 characters, uppercase, lowercase, number and special character!"
        });
    }

    // Confirm password
    if (password !== confirmPassword) {
        return res.status(400).render("index", {
            error: "Password and Confirm Password do not match!"
        });
    }

    // Duplicate email check
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(400).render("index", {
            error: "This email is already registered!"
        });
    }

    // Temporary storage
    users.push({
        name: name.trim(),
        email,
        password
    });

    console.log("Registered User:", {
        name: name.trim(),
        email
    });

    res.render("success", {
        name: name.trim(),
        email
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Task 4 server running at http://localhost:${PORT}`);
});