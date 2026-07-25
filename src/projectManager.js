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

  addToDoToProject(projectId, title, description, dueDate, priority) {
    const project = this.findProject(projectId);
    const todo = new ToDo(title, description, dueDate, priority);
    project.addToDo(todo);

    return todo;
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