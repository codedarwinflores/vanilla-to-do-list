import './style.css';
import { TodoApp } from './app/TodoApp.js';

window.addEventListener('DOMContentLoaded', () => {
  const app = new TodoApp();
  app.init();
});
