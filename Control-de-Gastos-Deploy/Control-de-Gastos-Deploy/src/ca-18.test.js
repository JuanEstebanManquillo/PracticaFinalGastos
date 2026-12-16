import { beforeEach, describe, expect, it } from 'vitest';
import { montarApp } from './pruebas/util.js';

describe('CA-18. Verse bien en teléfono y en computador', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('mantiene visibles presupuesto, registro de gasto, total y saldo', () => {
    const contenedor = montarApp();

    for (const selector of [
      '#presupuesto',
      '#form-gasto',
      '[data-total-gastado]',
      '[data-lo-que-queda]',
    ]) {
      const elemento = contenedor.querySelector(selector);

      expect(elemento).not.toBeNull();
      expect(elemento.closest('[hidden]')).toBeNull();
    }
  });
});
