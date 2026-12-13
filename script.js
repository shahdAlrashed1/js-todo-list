let todos = [];

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const filterInput = document.getElementById("filter-input");
const todoList = document.getElementById("todo-list");
const itemCounter = document.getElementById("item-counter");

function renderTodos() {
  const searchText = filterInput.value.toLowerCase();
  todoList.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const item = todos[i];

    if (!item.text.toLowerCase().includes(searchText)) {
      continue;
    }

    const li = document.createElement("li");
    li.className =
      "flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700";

    const span = document.createElement("span");
    span.textContent = item.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className =
      "text-xs font-medium text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition";

    deleteBtn.addEventListener("click", function () {
      deleteTodo(item.id);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  }

  itemCounter.textContent =
    todos.length === 1 ? "1 item" : `${todos.length} items`;
}

function addTodo() {
  const cleanText = todoInput.value.trim();

  if (cleanText === "") {
    return;
  }

  // Use a unique timestamp ID so deletion stays accurate while filtered
  todos.push({
    id: Date.now(),
    text: cleanText,
  });

  todoInput.value = "";
  renderTodos();
}

function deleteTodo(id) {
  const updatedTodos = [];

  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id !== id) {
      updatedTodos.push(todos[i]);
    }
  }

  todos = updatedTodos;
  renderTodos();
}

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});

filterInput.addEventListener("input", renderTodos);
