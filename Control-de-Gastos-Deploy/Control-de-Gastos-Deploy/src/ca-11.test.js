import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-11. No eliminar si no se confirma', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('mantiene el gasto y el total cuando se cancela la confirmación', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 200000);
    registrarGasto(contenedor, {
      monto: 30000,
      categoria: 'Ocio',
      fecha: '2026-11-18',
      descripcion: 'Cine',
    });
    registrarGasto(contenedor, {
      monto: 10000,
      categoria: 'Transporte',
      fecha: '2026-11-18',
    });

    vi.spyOn(window, 'confirm').mockReturnValue(false);
    contenedor.querySelector('.boton-eliminar').click();

    expect(contenedor.querySelectorAll('#lista-gastos li')).toHaveLength(2);
    expect(contenedor.querySelector('#lista-gastos').textContent).toContain('Cine');
    expect(totalGastado(contenedor)).toBe('$ 40.000');
  });
});
