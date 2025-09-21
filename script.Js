

const taskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");
const addBtn = document.getElementById("add-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Renderizar tareas guardadas al iniciar
renderTasks();

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  if (taskInput.value.trim() === "") return;

  const newTask = {
    text: taskInput.value,
    completed: false,
    favorite: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edita tu tarea:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function favoriteTask(index) {
  tasks[index].favorite = !tasks[index].favorite;
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    if (task.completed) taskDiv.classList.add("completed");

    taskDiv.innerHTML = `
      <div class="left">
        <input type="checkbox" ${task.completed ? "checked" : ""} 
               onchange="toggleTask(${index})">
        <span class="text">${task.text}</span>
      </div>
      <div class="icons">
        <span onclick="editTask(${index})">✏️</span>
        <span onclick="deleteTask(${index})">🗑️</span>
        <span onclick="favoriteTask(${index})">
          ${task.favorite ? "🌟" : "⭐"}
        </span>
      </div>
    `;

    taskList.appendChild(taskDiv);
  });
}

