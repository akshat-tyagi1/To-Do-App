export default class ToDo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.id = crypto.randomUUID();
    this.completed = false;
  }

  update(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }

  toggleStatus() {
    this.completed = !this.completed;
  }

  static fromJSON(data) {
    const todo = new ToDo(data.title, data.description, data.dueDate, data.priority);
    todo.id = data.id;
    todo.completed = data.completed;
    return todo;
  }
}
