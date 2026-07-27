import ToDo from "./todo.js";

export default class Project {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.todos = [];
  }

  updateProject (name) {
    this.name = name;
  }

  addToDo(toDo) {
    this.todos.push(toDo);
  }

  deleteTodo(id) {
    const index = this.todos.findIndex((p) => p.id === id);
    this.todos.splice(index, 1);

    return [...this.todos];
  }

  getToDo(id) {
    return this.todos.find((t) => t.id === id);
  }

  get getToDos() {
    return [...this.todos];
  }

  static fromJSON(data) {
    const project = new Project(data.name);
    project.id = data.id;
    project.todos = data.todos.map((todoData) => ToDo.fromJSON(todoData));
    return project;
  }
}
