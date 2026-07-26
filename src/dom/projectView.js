import { createElement, Trash2, Pencil, Pen } from "lucide";

export default function renderProject(projects, activeId) {
  const projectsContainer = document.querySelector(".projects-container");
  projectsContainer.innerHTML = "";

  if (projects.length === 0) return;

  projects.forEach((project) => {
    const li = document.createElement("li");
    li.classList.add("project-list");
    li.textContent = project.name;
    li.dataset.id = project.id;

    if (project.id === activeId) li.classList.add("active");

    const deleteBtn = document.createElement("button");
    const editBtn = document.createElement("button");

    deleteBtn.classList.add("project-delete-btn");
    deleteBtn.appendChild(createElement(Trash2, { size: 16 }));

    editBtn.classList.add("project-edit-btn");
    editBtn.appendChild(createElement(Pencil, { size: 16 }));

    const actions = document.createElement("div");
    actions.classList.add("project-actions");
    actions.append(editBtn, deleteBtn);

    li.append(actions);

    projectsContainer.appendChild(li);
  });
}
