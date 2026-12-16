import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  definirPresupuesto,
  loQueQueda,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-10. Eliminar un gasto al confirmar', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('borra el gasto confirmado, recalcula y no vuelve al recargar', () => {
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

    expect(totalGastado(contenedor)).toBe('$ 40.000');
    expect(loQueQueda(contenedor)).toBe('$ 160.000');

    vi.spyOn(window, 'confirm').mockReturnValue(true);
    contenedor.querySelector('.boton-eliminar').click();

    const restante = contenedor.querySelectorAll('#lista-gastos li');

    expect(restante).toHaveLength(1);
    expect(restante[0].textContent).toContain('Transporte');
    expect(restante[0].textContent).not.toContain('Cine');
    expect(totalGastado(contenedor)).toBe('$ 10.000');
    expect(loQueQueda(contenedor)).toBe('$ 190.000');

    const recargada = montarApp();

    expect(recargada.querySelector('#lista-gastos').textContent).not.toContain('Cine');
    expect(totalGastado(recargada)).toBe('$ 10.000');
  });
});
