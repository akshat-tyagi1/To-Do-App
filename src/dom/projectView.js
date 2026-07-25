import { createElement, Trash2 } from "lucide";

export default function renderProject(projects) {
  const projectsContainer = document.querySelector(".projects-container");
  projectsContainer.innerHTML = "";

  projects.forEach((project) => {
    const li = document.createElement("li");
    li.classList.add("project-list");
    li.textContent = project.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("project-delete-btn");
    deleteBtn.appendChild(createElement(Trash2, { size: 16 }));

    li.appendChild(deleteBtn);

    projectsContainer.appendChild(li);
  });
}
