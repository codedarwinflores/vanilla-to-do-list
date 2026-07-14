import { TaskService } from '../services/TaskService.js';
import { TaskRepository } from '../repositories/TaskRepository.js';
import { LocalStorageAdapter } from '../storage/LocalStorageAdapter.js';
import { TaskListRenderer } from '../ui/TaskListRenderer.js';
import { StatsRenderer } from '../ui/StatsRenderer.js';
import { FilterController } from '../ui/FilterController.js';

/**
 * Composition root de la aplicación: conecta servicio, repositorio,
 * almacenamiento y componentes de UI. No contiene reglas de negocio
 * ni lógica de renderizado propias; solo orquesta colaboradores.
 */
export class TodoApp {
  constructor() {
    const storageAdapter = new LocalStorageAdapter();
    const taskRepository = new TaskRepository(storageAdapter);
    this.taskService = new TaskService(taskRepository);

    this.currentFilter = 'all';

    this.taskListRenderer = new TaskListRenderer('taskList', {
      onToggle: (id) => this.toggleTask(id),
      onDelete: (id) => this.deleteTask(id),
    });

    this.statsRenderer = new StatsRenderer('stats');

    this.filterController = new FilterController('.filter-btn', (filter) =>
      this.setFilter(filter)
    );

    this.taskInput = document.getElementById('taskInput');
    this.addButton = document.getElementById('addBtn');
  }

  init() {
    this._bindEvents();
    this._refresh();
  }

  _bindEvents() {
    this.addButton.addEventListener('click', () => this.addTask());

    this.taskInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.addTask();
      }
    });
  }

  addTask() {
    try {
      this.taskService.addTask(this.taskInput.value);
      this.taskInput.value = '';
      this._refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  toggleTask(id) {
    this.taskService.toggleTask(id);
    this._refresh();
  }

  deleteTask(id) {
    this.taskService.deleteTask(id);
    this._refresh();
  }

  setFilter(filter) {
    this.currentFilter = filter;
    this._refresh();
  }

  _refresh() {
    const filteredTasks = this.taskService.getFiltered(this.currentFilter);
    this.taskListRenderer.render(filteredTasks);
    this.statsRenderer.render(this.taskService.getStats());
  }
}
