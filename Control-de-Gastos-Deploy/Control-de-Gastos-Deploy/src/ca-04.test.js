import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  textoError,
  totalGastado,
} from './pruebas/util.js';

describe('CA-04. Rechazar un monto con decimales', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra un error y no registra el gasto', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    registrarGasto(contenedor, {
      monto: 20.5,
      categoria: 'Ocio',
      fecha: '2026-11-20',
    });

    expect(textoError(contenedor)).toBe(
      'El monto debe ser un número entero mayor que 0.',
    );
    expect(contenedor.querySelector('#lista-gastos li')).toBeNull();
    expect(totalGastado(contenedor)).toBe('$ 0');
  });
});
