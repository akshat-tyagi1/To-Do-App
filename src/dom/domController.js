import { createElement, Menu, House, Trash2, Pencil, Plus, X } from "lucide";
import projectManager from "../projectManager.js";
import renderProject from "./projectView.js";
import renderTasks from "./todoView.js";

export function initIcons() {
  const menuIcon = createElement(Menu, {
    size: 20,
    strokeWidth: 1.5,
    color: "currentColor",
  });
  document.querySelector(".sidebar-btn").appendChild(menuIcon);

  const homeIcon = createElement(House, {
    size: 20,
    strokeWidth: 1.5,
    color: "currentColor",
  });
  document.querySelector(".home-btn").appendChild(homeIcon);

  const plusIcon = createElement(Plus, {
    size: 24,
    strokeWidth: 2,
    color: "currentColor",
  });
  document.querySelector(".task-btn").appendChild(plusIcon);
}

// button functioning

export function initApp() {
  //project button event isteners

  document.querySelector(".project-btn").addEventListener("click", () => {
    document.querySelector(".project-dialog").showModal();
  });

  // project form submit event listener

  const projectForm = document.querySelector(".new-project-form");

  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const projectData = new FormData(projectForm);
    const project = projectManager.createProject(
      projectData.get("project-title"),
    );

    projectManager.activeProject(project.id);

    renderProject(projectManager.getProjects, projectManager.getActiveId);

    projectForm.reset();
    document.querySelector(".project-dialog").close();
  });

  // task button eventlisteners
  document.querySelector(".task-btn").addEventListener("click", () => {
    document.querySelector(".form-container").showModal();
  });

  const taskFrom = document.querySelector(".task-form");
  taskFrom.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskData = new FormData(taskFrom);

    const title = taskData.get("task-title");
    const description = taskData.get("task-description");
    const dueDate = taskData.get("due-date");
    const priority = taskData.get("priority");

    const todoTask = projectManager.addToDoToProject(
      projectManager.getActiveId,
      title,
      description,
      dueDate,
      priority,
    );

    renderTasks(projectManager.getActiveProject.getToDos);

    taskFrom.reset();
    document.querySelector(".form-container").close();
  });

  // close button eventlisteners

  document.querySelectorAll(".close-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.form.reset();
      btn.closest("dialog").close();
    });
  });

  // projectConatiner eventlisteners

  document
    .querySelector(".projects-container")
    .addEventListener("click", (e) => {
      if (e.target.closest(".project-delete-btn")) {
        const li = e.target.closest(".project-list");
        const id = li.dataset.id;
        let activeId = projectManager.getActiveId;

        if (id === activeId) {
          projectManager.deleteProject(id);

          if (projectManager.getProjects.length === 0) {
            renderProject(projectManager.getProjects, activeId);
            renderTasks([]);
            return;
          }

          projectManager.activeProject(projectManager.getProjects[0].id);
          activeId = projectManager.getActiveId;

          renderProject(projectManager.getProjects, activeId);
          renderTasks(projectManager.getActiveProject.getToDos);

          return;
        }

        projectManager.deleteProject(id);
        renderProject(projectManager.getProjects, activeId);
      } else if (e.target.closest(".project-list")) {
        const li = e.target.closest(".project-list");
        const id = li.dataset.id;

        projectManager.activeProject(id);

        const activeId = projectManager.getActiveId;

        renderProject(projectManager.getProjects, activeId);
        renderTasks(projectManager.getActiveProject.getToDos);
      }
    });

    // task delete button eventlistener

    document.querySelector(".tasks-body").addEventListener("click", (e) => {
        if(!e.target.closest(".todo-delete-btn")) return;

        const taskId = e.target.closest(".task-card").dataset.id;
        const projectID = projectManager.getActiveId;

        const tasks = projectManager.deleteToDoFromProject(projectID, taskId);

        renderTasks(tasks);
    })
}
