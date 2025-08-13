let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onchange = () => toggleTask(index);

    // Text
    const text = document.createElement("span");
    text.className = "task-text";
    text.contentEditable = true;
    text.textContent = task.text;
    text.onblur = () => editTask(index, text.textContent);

    if (task.completed) {
      text.classList.add("completed"); // ✅ Only text gets the line
    }

    // Actions
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteTask(index);
    actions.appendChild(delBtn);

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(actions);

    list.appendChild(li);
  });
}


function addTask() {
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (text === "") {
    alert("Please enter a task.");
    return;
  }
  tasks.push({ text, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index, newText) {
  if (newText.trim() === "") {
    alert("Task cannot be empty.");
    renderTasks();
    return;
  }
  tasks[index].text = newText.trim();
  saveTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

document.addEventListener("DOMContentLoaded", renderTasks);
