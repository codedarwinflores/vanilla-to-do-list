/**
 * Responsabilidad única: gestionar la interacción de los botones de filtro
 * (estado visual "active" y notificación del filtro elegido).
 */
export class FilterController {
  constructor(buttonSelector, onFilterChange) {
    this.buttons = document.querySelectorAll(buttonSelector);
    this.onFilterChange = onFilterChange;
    this._bindEvents();
  }

  _bindEvents() {
    this.buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        this._setActiveButton(button);
        this.onFilterChange(filter);
      });
    });
  }

  _setActiveButton(activeButton) {
    this.buttons.forEach((button) => button.classList.remove('active'));
    activeButton.classList.add('active');
  }
}
