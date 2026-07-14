import { Task } from '../models/Task.js';

/**
 * Responsabilidad única: reglas de negocio sobre tareas
 * (crear, completar, eliminar, filtrar, calcular estadísticas).
 * No conoce nada sobre el DOM ni sobre cómo se persisten los datos:
 * depende de TaskRepository (DIP), inyectado por quien lo instancia.
 */
export class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
    this.tasks = this.taskRepository.getAll();
    this.nextId = this._calculateNextId();
  }

  _calculateNextId() {
    if (this.tasks.length === 0) return 1;
    return Math.max(...this.tasks.map((task) => task.id)) + 1;
  }

  _persist() {
    this.taskRepository.saveAll(this.tasks);
  }

  getAll() {
    return [...this.tasks];
  }

  addTask(text) {
    const trimmedText = (text || '').trim();
    if (trimmedText === '') {
      throw new Error('Por favor escribe una tarea');
    }

    const task = new Task(this.nextId++, trimmedText);
    this.tasks.push(task);
    this._persist();
    return task;
  }

  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new Error(`Tarea con id ${id} no encontrada`);
    }
    task.toggleCompleted();
    this._persist();
    return task;
  }

  deleteTask(id) {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter((task) => task.id !== id);

    if (this.tasks.length === initialLength) {
      throw new Error(`Tarea con id ${id} no encontrada`);
    }
    this._persist();
  }

  getFiltered(filter) {
    switch (filter) {
      case 'active':
        return this.tasks.filter((task) => !task.completed);
      case 'completed':
        return this.tasks.filter((task) => task.completed);
      case 'all':
      default:
        return this.getAll();
    }
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((task) => task.completed).length;
    return { total, completed, active: total - completed };
  }
}
