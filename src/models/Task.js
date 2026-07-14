/**
 * Representa una tarea individual de la lista.
 * Responsabilidad única: encapsular el estado y comportamiento de una tarea.
 */
export class Task {
  constructor(id, text, completed = false, createdAt = new Date().toISOString()) {
    this.id = id;
    this.text = text;
    this.completed = completed;
    this.createdAt = createdAt;
  }

  toggleCompleted() {
    this.completed = !this.completed;
  }

  static fromJSON(data) {
    return new Task(data.id, data.text, data.completed, data.createdAt);
  }
}
