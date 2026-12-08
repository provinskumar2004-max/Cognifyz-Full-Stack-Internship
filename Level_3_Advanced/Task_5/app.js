const express = require("express");
const path = require("path");

const app = express();
const PORT = 3005;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Temporary in-memory data
let tasks = [
    { id: 1, title: "Learn JavaScript", completed: false },
    { id: 2, title: "Learn Node.js", completed: true },
    { id: 3, title: "Practice REST API", completed: false }
];

let nextId = 4;

// GET - Fetch all tasks
app.get("/api/tasks", (req, res) => {
    res.json({
        success: true,
        tasks
    });
});

// GET - Fetch single task
app.get("/api/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.json({ success: true, task });
});

// POST - Create new task
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Task title is required"
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        task: newTask
    });
});

// PUT - Update task
app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid task title is required"
            });
        }

        task.title = title.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Completed must be true or false"
            });
        }

        task.completed = completed;
    }

    res.json({
        success: true,
        message: "Task updated successfully",
        task
    });
});

// DELETE - Remove task
app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const taskExists = tasks.some(t => t.id === id);

    if (!taskExists) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    tasks = tasks.filter(t => t.id !== id);

    res.json({
        success: true,
        message: "Task deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});