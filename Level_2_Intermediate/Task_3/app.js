const express = require("express");
const path = require("path");

const app = express();
const PORT = 3003;

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home Route
app.get("/", (req, res) => {
    res.render("index");
});

// Contact Form Route
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    res.send(`
        <h1>Thank You, ${name}!</h1>
        <p>Your message has been received successfully.</p>
        <a href="/">Go Back Home</a>
    `);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Task 3 server running at http://localhost:${PORT}`);
});