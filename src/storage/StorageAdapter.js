/**
 * Contrato para cualquier mecanismo de persistencia.
 * Permite aplicar DIP: las capas superiores dependen de esta abstracción,
 * no de una implementación concreta (localStorage, IndexedDB, API remota, etc.).
 */
export class StorageAdapter {
  load(key) {
    throw new Error('load() debe ser implementado por la subclase');
  }

  save(key, value) {
    throw new Error('save() debe ser implementado por la subclase');
  }
}
