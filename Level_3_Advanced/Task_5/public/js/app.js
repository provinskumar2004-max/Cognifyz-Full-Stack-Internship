const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const message = document.getElementById("message");

// Show message
function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = type === "success"
        ? "success-message"
        : "error-message";

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
}

// GET - Fetch all tasks
async function fetchTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch tasks");
        }

        const data = await response.json();

        displayTasks(data.tasks);

    } catch (error) {
        taskList.innerHTML =
            '<p class="empty-message">Unable to load tasks. Please try again.</p>';

        showMessage(error.message, "error");
    }
}

// Display tasks
function displayTasks(tasks) {
    taskList.innerHTML = "";

    taskCount.textContent =
        `${tasks.length} ${tasks.length === 1 ? "Task" : "Tasks"}`;

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks available. Add your first task!</p>';
        return;
    }

    tasks.forEach(task => {
        const taskItem = document.createElement("div");

        taskItem.className = task.completed
            ? "task-item completed"
            : "task-item";

        const details = document.createElement("div");
        details.className = "task-details";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        checkbox.addEventListener("change", () => {
            updateTask(task.id, {
                completed: checkbox.checked
            });
        });

        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;

        details.append(checkbox, title);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);
        taskItem.append(details, actions);

        taskList.appendChild(taskItem);
    });
}

// POST - Create task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        showMessage("Please enter a task title.", "error");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to add task");
        }

        taskInput.value = "";

        showMessage("Task added successfully!");
        fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

// PUT - Update task
async function updateTask(id, updatedData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update task");
        }

        showMessage("Task updated successfully!");
        fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
        fetchTasks();
    }
}

// Edit task title
function editTask(task) {
    const newTitle = prompt("Enter updated task title:", task.title);

    if (newTitle === null) {
        return;
    }

    if (!newTitle.trim()) {
        showMessage("Task title cannot be empty.", "error");
        return;
    }

    updateTask(task.id, {
        title: newTitle.trim()
    });
}

// DELETE - Delete task
async function deleteTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to delete task");
        }

        showMessage("Task deleted successfully!");
        fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Load tasks when page opens
fetchTasks();