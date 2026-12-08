require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcryptjs");
const path = require("path");

const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3006;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session configuration
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI,
            collectionName: "sessions"
        }),

        cookie: {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);

// Make user available in EJS
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// Authentication middleware
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        return next();
    }

    return res.redirect("/login");
}

// Home route
app.get("/", (req, res) => {
    if (req.session.user) {
        return res.redirect("/dashboard");
    }

    res.redirect("/login");
});

// Registration page
app.get("/register", (req, res) => {
    if (req.session.user) {
        return res.redirect("/dashboard");
    }

    res.render("register", { error: null });
});

// Registration API
app.post("/register", async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).render("register", {
                error: "All fields are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).render("register", {
                error: "Password must contain at least 8 characters."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).render("register", {
                error: "Passwords do not match."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).render("register", {
                error: "Email is already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save user in MongoDB
        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        console.log("New user registered:", newUser.email);

        res.redirect("/login");

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).render("register", {
            error: "Something went wrong. Please try again."
        });
    }
});

// Login page
app.get("/login", (req, res) => {
    if (req.session.user) {
        return res.redirect("/dashboard");
    }

    res.render("login", { error: null });
});

// Login API
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).render("login", {
                error: "Please enter email and password."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(401).render("login", {
                error: "Invalid email or password."
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).render("login", {
                error: "Invalid email or password."
            });
        }

        // Regenerate session after successful login
        req.session.regenerate((err) => {
            if (err) {
                console.error(err);

                return res.status(500).render("login", {
                    error: "Unable to create login session."
                });
            }

            req.session.user = {
                id: user._id.toString(),
                name: user.name,
                email: user.email
            };

            req.session.save((saveError) => {
                if (saveError) {
                    console.error(saveError);

                    return res.status(500).render("login", {
                        error: "Unable to save login session."
                    });
                }

                res.redirect("/dashboard");
            });
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).render("login", {
            error: "Something went wrong. Please try again."
        });
    }
});

// Protected dashboard
app.get("/dashboard", isAuthenticated, (req, res) => {
    res.render("dashboard", {
        user: req.session.user
    });
});

// Protected API example
app.get("/api/profile", isAuthenticated, (req, res) => {
    res.json({
        success: true,
        user: req.session.user
    });
});

// Logout
app.post("/logout", isAuthenticated, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Logout error:", err);
            return res.status(500).send("Unable to logout.");
        }

        res.clearCookie("connect.sid");
        res.redirect("/login");
    });
});

// Connect MongoDB and start server
async function startServer() {
    try {
        if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
            throw new Error("MONGO_URI and SESSION_SECRET must be configured in .env");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error.message);
        process.exit(1);
    }
}

startServer();