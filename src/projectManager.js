import Project from "./project.js";
import ToDo from "./todo.js";

class ProjectManager {
  #projects = [];
  #activeProjectId = null;

  createProject(name) {
    const project = new Project(name);
    this.#projects.push(project);
    return project;
  }

  initializeDefaults() {
    if (this.#projects.length > 0) return;

    const project = this.createProject("Inbox");
    this.activeProject(project.id);

    this.addToDoToProject(
      project.id,
      "Welcome!",
      "This is your first task. You can edit or delete it.",
      "2026-07-25",
      "medium",
    );
  }

  deleteProject(id) {
    const index = this.#projects.findIndex((p) => p.id === id);
    this.#projects.splice(index, 1);
  }

  deleteToDoFromProject(projectId, todoId) {
    const project = this.findProject(projectId);
    return project.deleteTodo(todoId);
  }

  activeProject(id) {
    const index = this.#projects.findIndex((p) => p.id === id);
    this.#activeProjectId = id;
  }

  findProject(id) {
    return this.#projects.find((p) => p.id === id);
  }

  updateProject(projectId, name) {
    const project = this.findProject(projectId);
    project.updateProject(name);
  }

  addToDoToProject(projectId, title, description, dueDate, priority) {
    const project = this.findProject(projectId);
    const todo = new ToDo(title, description, dueDate, priority);
    project.addToDo(todo);
  }

  updateToDoInProject(projectId, taskId, title, description, dueDate, priority) {
    const project = this.findProject(projectId);
    const todo = project.getToDo(taskId);
    todo.update(title, description, dueDate, priority);
  }

  toggleStatusOfTodoInProject (projectId, taskId) {
    const project = this.findProject(projectId);
    const todo = project.getToDo(taskId);
    todo.toggleStatus();
  }

  get getProjects() {
    return [...this.#projects];
  }

  get getActiveId() {
    return this.#activeProjectId;
  }

  get getActiveProject() {
    return this.#projects.find((p) => p.id == this.#activeProjectId);
  }
}

export default new ProjectManager();
