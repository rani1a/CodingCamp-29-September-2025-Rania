const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskInput = document.getElementById("task");
const dateInput = document.getElementById("date");
const todoBody = document.getElementById("todo-body");

let todos = [];

// Render Tasks
function renderTodos() {
  todoBody.innerHTML = "";
  if (todos.length === 0) {
    todoBody.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
    return;
  }

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.status}</td>
      <td>
        <button onclick="markDone(${index})" class="done">Done</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    todoBody.appendChild(row);
  });
}

// Add Task
addBtn.addEventListener("click", () => {
  if (taskInput.value === "" || dateInput.value === "") {
    alert("Please enter task and date!");
    return;
  }

  todos.push({
    task: taskInput.value,
    date: dateInput.value,
    status: "Pending"
  });

  taskInput.value = "";
  dateInput.value = "";
  renderTodos();
});

// Mark Done
function markDone(index) {
  todos[index].status = "Done";
  renderTodos();
}

// Delete Single Task
function deleteTask(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Delete All
deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos();
});

// Initial render
renderTodos();
