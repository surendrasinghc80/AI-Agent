document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");

  function createTodoItem(text) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    li.appendChild(span);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    li.appendChild(deleteBtn);

    editBtn.addEventListener("click", () => {
      if (editBtn.textContent === "Edit") {
        const input = document.createElement("input");
        input.type = "text";
        input.value = span.textContent;
        li.insertBefore(input, span);
        li.removeChild(span);
        editBtn.textContent = "Save";
      } else {
        const input = li.querySelector("input");
        span.textContent = input.value;
        li.insertBefore(span, input);
        li.removeChild(input);
        editBtn.textContent = "Edit";
      }
    });

    deleteBtn.addEventListener("click", () => {
      todoList.removeChild(li);
    });

    return li;
  }

  addBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    if (text !== "") {
      const todoItem = createTodoItem(text);
      todoList.appendChild(todoItem);
      todoInput.value = "";
    }
  });

  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addBtn.click();
    }
  });
});
