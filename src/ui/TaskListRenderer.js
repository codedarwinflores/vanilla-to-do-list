/**
 * Responsabilidad única: renderizar la lista de tareas en el DOM
 * y delegar las acciones del usuario (toggle/delete) a callbacks externos.
 * No conoce reglas de negocio ni cómo se persisten las tareas.
 */
export class TaskListRenderer {
  constructor(containerId, { onToggle, onDelete }) {
    this.container = document.getElementById(containerId);
    this.onToggle = onToggle;
    this.onDelete = onDelete;
  }

  render(tasks) {
    this.container.innerHTML = '';

    if (tasks.length === 0) {
      this._renderEmptyState();
      return;
    }

    tasks.forEach((task) => this._renderTask(task));
  }

  _renderEmptyState() {
    this.container.innerHTML =
      '<p class="empty-state">No hay tareas para mostrar</p>';
  }

  _renderTask(task) {
    this.container.appendChild(this._buildTaskElement(task));
  }

  _buildTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = task.completed ? 'task-item completed' : 'task-item';

    taskDiv.innerHTML = `
      <span>${this._escapeHtml(task.text)}</span>
      <div class="task-buttons">
        <button class="complete-btn" data-id="${task.id}">
          ${task.completed ? 'Reactivar' : 'Completar'}
        </button>
        <button class="delete-btn" data-id="${task.id}">Eliminar</button>
      </div>`;

    taskDiv
      .querySelector('.complete-btn')
      .addEventListener('click', () => this.onToggle(task.id));

    taskDiv
      .querySelector('.delete-btn')
      .addEventListener('click', () => this.onDelete(task.id));

    return taskDiv;
  }

  _escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
