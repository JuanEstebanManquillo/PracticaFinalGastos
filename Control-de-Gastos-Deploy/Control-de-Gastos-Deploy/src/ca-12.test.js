import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

describe('CA-12. Mostrar la moneda como $ 1.250.000', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra presupuesto, gasto y total con punto de miles y sin decimales', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 1250000);
    registrarGasto(contenedor, {
      monto: 1250000,
      categoria: 'Hogar',
      fecha: '2026-11-20',
    });

    expect(contenedor.querySelector('[data-presupuesto]').textContent).toBe(
      '$ 1.250.000',
    );
    expect(contenedor.querySelector('.gasto-monto').textContent).toBe('$ 1.250.000');
    expect(totalGastado(contenedor)).toBe('$ 1.250.000');
  });
});
