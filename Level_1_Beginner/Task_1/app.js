const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS as the template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware to handle form data
app.use(express.urlencoded({ extended: true }));

// Serve static files such as CSS
app.use(express.static(path.join(__dirname, "public")));

// GET Route - Display Registration Form
app.get("/", (req, res) => {
    res.render("index", {
        title: "User Registration"
    });
});

// POST Route - Handle Form Submission
app.post("/submit", (req, res) => {
    const { name, email, password } = req.body;

    // Validate input fields
    if (!name || !email || !password) {
        return res.status(400).send("All fields are required!");
    }

    // Validate password length
    if (password.length < 8) {
        return res.status(400).send(
            "Password must be at least 8 characters long."
        );
    }

    // Render success page
    res.render("success", {
        name: name,
        email: email
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});