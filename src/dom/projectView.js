import { createElement, Trash2 } from "lucide";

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
    deleteBtn.classList.add("project-delete-btn");
    deleteBtn.appendChild(createElement(Trash2, { size: 16 }));

    li.appendChild(deleteBtn);

    projectsContainer.appendChild(li);
  });
}
