import { StorageAdapter } from './StorageAdapter.js';

/**
 * Implementación de StorageAdapter basada en localStorage del navegador.
 * Cumple LSP: puede sustituir a StorageAdapter en cualquier contexto sin
 * romper el comportamiento esperado por quien la consume.
 */
export class LocalStorageAdapter extends StorageAdapter {
  load(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.error(`Error al leer "${key}" de localStorage:`, error);
      return null;
    }
  }

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error al guardar "${key}" en localStorage:`, error);
    }
  }
}
