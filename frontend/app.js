const API_URL = "http://localhost:8080/tasks";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskIdInput = document.getElementById("taskId");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const completedInput = document.getElementById("completed");
const submitBtn = document.getElementById("submitBtn");

async function fetchTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    renderTasks(tasks);
}

function renderTasks(tasks) {
    taskList.innerHTML = tasks
        .map(
            (task) => `
        <div class="task">
            <div class="task-info">
                <h3>${task.title}</h3>
                <p>${task.description || ""}</p>
                <span class="status ${task.completed ? "done" : ""}">${task.completed ? "✓ Done" : "Pending"}</span>
            </div>
            <div class="task-actions">
                <button onclick="editTask(${task.id}, '${task.title}', '${task.description}', ${task.completed})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        </div>
    `
        )
        .join("");
}

async function createTask(data) {
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    fetchTasks();
}

async function updateTask(id, data) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    fetchTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTasks();
}

window.editTask = function (id, title, description, completed) {
    taskIdInput.value = id;
    titleInput.value = title;
    descriptionInput.value = description || "";
    completedInput.checked = completed;
    submitBtn.textContent = "Update Task";
};

taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
        title: titleInput.value,
        description: descriptionInput.value,
        completed: completedInput.checked,
    };
    const id = taskIdInput.value;
    if (id) {
        await updateTask(id, data);
    } else {
        await createTask(data);
    }
    taskForm.reset();
    taskIdInput.value = "";
    submitBtn.textContent = "Add Task";
});

fetchTasks();
