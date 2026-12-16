import { beforeEach, describe, expect, it } from 'vitest';
import { montarApp } from './pruebas/util.js';

describe('CA-17. Abrir una plataforma intuitiva', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra en español las áreas clave sin instrucciones adicionales', () => {
    const contenedor = montarApp();

    expect(contenedor.querySelector('h1').textContent).toBe('Control de gastos');

    for (const texto of [
      'Presupuesto mensual',
      'Registrar gasto',
      'Total gastado',
      'Lo que queda',
      'Gastos',
      'Todavía no hay gastos.',
    ]) {
      expect(contenedor.textContent).toContain(texto);
    }

    expect(contenedor.querySelector('#presupuesto')).not.toBeNull();
    expect(contenedor.querySelector('#form-gasto')).not.toBeNull();
    expect(contenedor.querySelector('[data-total-gastado]')).not.toBeNull();
    expect(contenedor.querySelector('[data-lo-que-queda]')).not.toBeNull();
  });
});
