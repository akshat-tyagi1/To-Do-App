import { createElement, Trash2 } from "lucide";

export default function renderTasks(Tasks) {
  const taskBody = document.querySelector(".task-body");

  Tasks.forEach((task) => {
    const card = document.createElement("div");
    const title = document.createElement("p");
    const description = document.createElement("p");
    const dueDate = document.createElement("p");
    const priority = document.createElement("p");
    const checkbox = document.createElement("input");
    const deleteBtn = document.createElement("button");

    title.classList.add("todo-tittle");
    title.textContent = task.title;

    description.classList.add("todo-description");
    description.textContent = task.description;

    dueDate.classList.add("todo-due-date");
    dueDate.textContent = `Due: ${task.dueDate}`;

    priority.classList.add("todo-priority");
    priority.textContent = `Priority: ${task.priority}`;

    checkbox.classList.add("todo-checkbox");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    deleteBtn.classList.add("todo-delete-btn");
    deleteBtn.appendChild(createElement(Trash2, { size: 16 }));

    card.append(title, description, dueDate, priority, checkbox, deleteBtn);

    taskBody.append(card);
  });
}
