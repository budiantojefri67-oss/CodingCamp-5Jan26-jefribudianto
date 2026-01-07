/// Initial empty array to hold todo items
let todo = [];

function addTodo() {
  const todoInput = document.getElementById("todo-input");
  const todoDate = document.getElementById("todo-date");

  /// Validation to ensure both fields are filled
  if (todoInput.value === "" || todoDate.value === "") {
    alert("Please fill in both the todo item and the date.");
  } else {
    const todoObj = {
      task: todoInput.value,
      date: todoDate.value,
    };

    todo.push(todoObj);

    renderTodos();

    /// Clear input fields after adding
    todoInput.value = "";
    todoDate.value = "";
  }
}

/// Function to reset the todo list
function resetTodos() {
  todo = [];

  /// Re-render the empty list
  renderTodos();
}

function renderTodos(items = todo) {
  const todoList = document.getElementById("todo-list");

  todoList.innerHTML = "";

  items.forEach((todo) => {
    todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} 
                <span class="text-sm text-gray-500">(${todo.date})</span>
            </p>
            <hr />
        </li>`;
  });
}

/// Placeholder for future filter functionality
function filterTodos() {
  const dateValue = document.getElementById("todo-date").value;

  if (dateValue === "") {
    alert("Pilih tanggal dulu untuk melakukan filter!");
    return;
  }

  // Filter data berdasarkan tanggal
  const filtered = todo.filter((item) => item.date === dateValue);

  renderTodos(filtered);
}
