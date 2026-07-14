/**
 * Responsabilidad única: mostrar el resumen de estadísticas de tareas.
 */
export class StatsRenderer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render({ total, completed, active }) {
    this.container.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  }
}
