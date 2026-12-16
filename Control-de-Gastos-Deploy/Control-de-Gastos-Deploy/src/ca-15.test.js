import { beforeEach, describe, expect, it } from 'vitest';
import { montarApp, totalGastado } from './pruebas/util.js';

describe('CA-15. Mostrar el estado vacío', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra «Todavía no hay gastos.» y el total en $ 0', () => {
    const contenedor = montarApp();

    const mensaje = contenedor.querySelector('[data-vacio]');

    expect(mensaje).not.toBeNull();
    expect(mensaje.hidden).toBe(false);
    expect(mensaje.textContent).toBe('Todavía no hay gastos.');
    expect(totalGastado(contenedor)).toBe('$ 0');
  });
});
