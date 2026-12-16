import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-14. Guardar un gasto sin descripción', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('guarda el gasto con la descripción vacía', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    registrarGasto(contenedor, {
      monto: 8000,
      categoria: 'Transporte',
      fecha: '2026-11-20',
      descripcion: '',
    });

    const gasto = contenedor.querySelector('#lista-gastos li');

    expect(gasto).not.toBeNull();
    expect(gasto.querySelector('.gasto-descripcion').textContent).toBe('');
    expect(totalGastado(contenedor)).toBe('$ 8.000');
  });
});
