import { createElement, Menu, Plus } from "lucide";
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

  const plusIcon = createElement(Plus, {
    size: 24,
    strokeWidth: 2,
    color: "currentColor",
  });
  document.querySelector(".task-btn").appendChild(plusIcon);
}

// button functioning

export function initApp() {
  renderProject(projectManager.getProjects, projectManager.getActiveId);

  if (projectManager.getActiveProject) {
    renderTasks(projectManager.getActiveProject.getToDos);
  } else {
    renderTasks([]);
  }

  // projectConatiner eventlisteners

  let editingProjectId = null;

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
      } else if (e.target.closest(".project-edit-btn")) {
        const li = e.target.closest(".project-list");
        const projectId = li.dataset.id;
        const project = projectManager.findProject(projectId);

        editingProjectId = projectId;

        document.querySelector("#project-title").value = project.name;
        document.querySelector(".project-dialog").showModal();
      } else if (e.target.closest(".project-list")) {
        const li = e.target.closest(".project-list");
        const id = li.dataset.id;

        projectManager.activeProject(id);

        const activeId = projectManager.getActiveId;

        renderProject(projectManager.getProjects, activeId);
        renderTasks(projectManager.getActiveProject.getToDos);
      }
    });

  document.querySelector(".project-btn").addEventListener("click", () => {
    document.querySelector(".project-dialog").showModal();
  });

  // project form submit event listener

  document
    .querySelector(".new-project-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();
      const projectData = new FormData(
        document.querySelector(".new-project-form"),
      );

      if (editingProjectId !== null) {
        projectManager.updateProject(
          editingProjectId,
          projectData.get("project-title"),
        );

        editingProjectId = null;
      } else {
        const project = projectManager.createProject(
          projectData.get("project-title"),
        );
        projectManager.activeProject(project.id);
      }

      renderProject(projectManager.getProjects, projectManager.getActiveId);
      renderTasks(projectManager.getActiveProject.getToDos);

      document.querySelector(".new-project-form").reset();
      document.querySelector(".project-dialog").close();
    });

  //task submit button eventlistner

  let editingTaskId = null;

  document.querySelector(".task-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const taskData = new FormData(document.querySelector(".task-form"));

    const title = taskData.get("task-title");
    const description = taskData.get("task-description");
    const dueDate = taskData.get("due-date");
    const priority = taskData.get("priority");
    const projectId = projectManager.getActiveId;

    if (editingTaskId !== null) {
      projectManager.updateToDoInProject(
        projectId,
        editingTaskId,
        title,
        description,
        dueDate,
        priority,
      );

      editingTaskId = null;
    } else {
      projectManager.addToDoToProject(
        projectManager.getActiveId,
        title,
        description,
        dueDate,
        priority,
      );
    }

    renderTasks(projectManager.getActiveProject.getToDos);

    document.querySelector(".task-form").reset();
    document.querySelector(".form-container").close();
  });

  //close buttons eventlisteners

  document.querySelectorAll(".close-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = btn.closest("dialog");
      const form = dialog.querySelector("form");
      if (form) form.reset();
      dialog.close();
      editingTaskId = null;
      editingProjectId = null;
    });
  });

  // task card buttons eventlistener

  document.querySelector(".tasks-body").addEventListener("click", (e) => {
    if (e.target.closest(".task-edit-btn")) {
      const taskId = e.target.closest(".task-card").dataset.id;
      const todo = projectManager.getActiveProject.getToDo(taskId);
      editingTaskId = todo.id;
      openEditDialog(todo);
    } else if (e.target.closest(".todo-delete-btn")) {
      const taskId = e.target.closest(".task-card").dataset.id;
      const projectId = projectManager.getActiveId;
      const tasks = projectManager.deleteToDoFromProject(projectId, taskId);
      renderTasks(tasks);
    }
  });

  // checkbox eventlistner

  document.querySelector(".tasks-body").addEventListener("change", (e) => {
    if (!e.target.closest(".todo-checkbox")) return;

    const taskId = e.target.closest(".task-card").dataset.id;
    const projectId = projectManager.getActiveId;

    projectManager.toggleStatusOfTodoInProject(projectId, taskId);
  });

  // add new task btn event listener;

  document.querySelector(".task-btn").addEventListener("click", () => {
    document.querySelector(".form-container").showModal();
  });

  //sidebar button eventlistner

  document.querySelector(".sidebar-btn").addEventListener("click", () => {
    document.body.classList.toggle("sidebar-collapsed");
  });
}

function openEditDialog(todo) {
  document.querySelector("#task-title").value = todo.title;
  document.querySelector("#task-description").value = todo.description;
  document.querySelector("#due-date").value = todo.dueDate;
  document.querySelector("#priority").value = todo.priority;

  document.querySelector(".form-container").showModal();
}
