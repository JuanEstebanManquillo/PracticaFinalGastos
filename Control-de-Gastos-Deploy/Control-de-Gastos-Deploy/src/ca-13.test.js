import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
} from './pruebas/util.js';

describe('CA-13. Guardar un gasto con descripción', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra en la lista la descripción escrita', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    registrarGasto(contenedor, {
      monto: 18000,
      categoria: 'Comida',
      fecha: '2026-11-20',
      descripcion: 'Almuerzo en la cafetería',
    });

    const gasto = contenedor.querySelector('#lista-gastos li');

    expect(gasto).not.toBeNull();
    expect(gasto.querySelector('.gasto-descripcion').textContent).toBe(
      'Almuerzo en la cafetería',
    );
  });
});
