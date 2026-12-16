import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  loQueQueda,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-09. Conservar los datos al recargar', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('mantiene presupuesto, gasto y totales al volver a abrir la página', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);
    registrarGasto(contenedor, {
      monto: 25000,
      categoria: 'Comida',
      fecha: '2026-11-20',
      descripcion: 'Almuerzo',
    });

    const recargada = montarApp();

    expect(recargada.querySelector('#presupuesto').value).toBe('500000');

    const gasto = recargada.querySelector('#lista-gastos li');

    expect(gasto).not.toBeNull();
    expect(gasto.textContent).toContain('$ 25.000');
    expect(gasto.textContent).toContain('Comida');
    expect(gasto.textContent).toContain('20/11/2026');
    expect(gasto.textContent).toContain('Almuerzo');
    expect(totalGastado(recargada)).toBe('$ 25.000');
    expect(loQueQueda(recargada)).toBe('$ 475.000');
  });
});
