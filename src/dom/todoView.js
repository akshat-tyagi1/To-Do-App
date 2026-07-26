import { createElement, Trash2, Pencil } from "lucide";

export default function renderTasks(Tasks) {
  const taskBody = document.querySelector(".tasks-body");
  taskBody.innerHTML = "";

  Tasks.forEach((task) => {
    const card = document.createElement("div");
    const header = document.createElement("div");
    const title = document.createElement("p");
    const checkbox = document.createElement("input");
    const description = document.createElement("p");
    const footer = document.createElement("div");
    const dueDate = document.createElement("p");
    const priorityBadge = document.createElement("span");
    const editBtn = document.createElement("button")
    const deleteBtn = document.createElement("button");

    card.classList.add("task-card");
    card.dataset.priority = task.priority;
    card.dataset.id = task.id;

    header.classList.add("task-header");

    title.classList.add("todo-tittle");
    title.textContent = task.title;

    checkbox.classList.add("todo-checkbox");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    header.append(title, checkbox);

    description.classList.add("todo-description");
    description.textContent = task.description;

    footer.classList.add("task-footer");

    dueDate.classList.add("todo-due-date");
    dueDate.textContent = `📆 : ${task.dueDate}`;

    priorityBadge.classList.add("todo-priority-badge");
    priorityBadge.dataset.priority = task.priority;
    priorityBadge.textContent = task.priority;

    editBtn.classList.add("task-edit-btn");
    editBtn.appendChild(createElement(Pencil, { size: 16 }));


    deleteBtn.classList.add("todo-delete-btn");
    deleteBtn.appendChild(createElement(Trash2, { size: 16 }));

    footer.append(dueDate, priorityBadge, editBtn, deleteBtn);

    card.append(header, description, footer);

    taskBody.append(card);
  });
}
