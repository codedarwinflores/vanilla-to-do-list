import { Task } from '../models/Task.js';

const STORAGE_KEY = 'tasks';

/**
 * Responsabilidad única: traducir entre el modelo Task y el mecanismo
 * de persistencia (StorageAdapter), sin conocer detalles de negocio.
 */
export class TaskRepository {
  constructor(storageAdapter) {
    this.storageAdapter = storageAdapter;
  }

  getAll() {
    const rawTasks = this.storageAdapter.load(STORAGE_KEY) || [];
    return rawTasks.map(Task.fromJSON);
  }

  saveAll(tasks) {
    this.storageAdapter.save(STORAGE_KEY, tasks);
  }
}
