require("dotenv").config();

const express = require("express");
const session = require("express-session");
const multer = require("multer");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3008;

// Create uploads folder automatically
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Middleware
app.use(helmet());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || "temporary_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60
    }
}));

// Rate limiter
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: "Too many login attempts. Please try again later."
});

// In-memory task storage
let tasks = [];
let nextId = 1;

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1e9);

        cb(null, uniqueName + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowed = [".pdf", ".png", ".jpg", ".jpeg", ".txt"];
        const extension = path.extname(file.originalname).toLowerCase();

        if (allowed.includes(extension)) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF, PNG, JPG and TXT files are allowed."));
        }
    }
});

// Custom authentication middleware
function isAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }

    res.redirect("/");
}

// Home page
app.get("/", (req, res) => {
    if (req.session.user) {
        return res.redirect("/dashboard");
    }

    res.render("index", { error: null });
});

// Login route
app.post("/login", loginLimiter, (req, res) => {
    const { username, password } = req.body;

    if (
        username === process.env.ADMIN_USERNAME &&
        password === process.env.ADMIN_PASSWORD
    ) {
        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).send("Session error");
            }

            req.session.user = username;
            res.redirect("/dashboard");
        });
    } else {
        res.status(401).render("index", {
            error: "Invalid username or password."
        });
    }
});

// Dashboard
app.get("/dashboard", isAuthenticated, (req, res) => {
    const search = (req.query.search || "").trim().toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(search)
    );

    res.render("dashboard", {
        tasks: filteredTasks,
        username: req.session.user,
        search,
        error: null
    });
});

// Add task
app.post(
    "/tasks/add",
    isAuthenticated,
    upload.single("attachment"),
    (req, res) => {
        const title = (req.body.title || "").trim();
        const description = (req.body.description || "").trim();

        if (!title || title.length > 100) {
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }

            return res.status(400).send(
                "Task title is required and must be under 100 characters."
            );
        }

        const task = {
            id: nextId++,
            title,
            description,
            attachment: req.file ? req.file.filename : null,
            completed: false,
            createdAt: new Date().toLocaleString()
        };

        tasks.push(task);

        res.redirect("/dashboard");
    }
);

// Mark task complete or incomplete
app.post("/tasks/toggle/:id", isAuthenticated, (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).send("Task not found");
    }

    task.completed = !task.completed;

    res.redirect("/dashboard");
});

// Delete task
app.post("/tasks/delete/:id", isAuthenticated, (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).send("Task not found");
    }

    const task = tasks[index];

    if (task.attachment) {
        const filePath = path.join(uploadDir, task.attachment);

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }

    tasks.splice(index, 1);

    res.redirect("/dashboard");
});

// Download attachment
app.get("/uploads/:filename", isAuthenticated, (req, res) => {
    const filename = path.basename(req.params.filename);
    const filePath = path.join(uploadDir, filename);

    if (!fs.existsSync(filePath)) {
        return res.status(404).send("File not found");
    }

    res.download(filePath);
});

// Logout
app.post("/logout", isAuthenticated, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Unable to logout");
        }

        res.clearCookie("connect.sid");
        res.redirect("/");
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.message);

    if (err instanceof multer.MulterError) {
        return res.status(400).send("File upload error: " + err.message);
    }

    res.status(400).send(err.message || "Something went wrong.");
});

// Start server
app.listen(PORT, () => {
    console.log(`TaskFlow server running at http://localhost:${PORT}`);
});