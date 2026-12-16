import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  loQueQueda,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-08. Avisar al superar el presupuesto y guardar el gasto', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra la alerta, guarda el gasto y calcula el saldo negativo', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 100000);

    registrarGasto(contenedor, {
      monto: 50000,
      categoria: 'Comida',
      fecha: '2026-11-10',
    });
    registrarGasto(contenedor, {
      monto: 40000,
      categoria: 'Transporte',
      fecha: '2026-11-10',
    });

    expect(contenedor.querySelector('[data-alerta]').hidden).toBe(true);

    registrarGasto(contenedor, {
      monto: 20000,
      categoria: 'Ocio',
      fecha: '2026-11-20',
    });

    const alerta = contenedor.querySelector('[data-alerta]');

    expect(alerta.hidden).toBe(false);
    expect(alerta.textContent).toContain('Superaste el presupuesto mensual.');
    expect(contenedor.querySelectorAll('#lista-gastos li')).toHaveLength(3);
    expect(contenedor.querySelector('#lista-gastos').textContent).toContain('$ 20.000');
    expect(totalGastado(contenedor)).toBe('$ 110.000');
    expect(loQueQueda(contenedor)).toBe('-$ 10.000');
  });
});
