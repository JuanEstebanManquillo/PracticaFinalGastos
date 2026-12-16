import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  textoError,
  totalGastado,
} from './pruebas/util.js';

describe('CA-05. Rechazar un gasto sin fecha', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra un error y no registra el gasto', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    registrarGasto(contenedor, {
      monto: 10000,
      categoria: 'Comida',
      fecha: '',
    });

    expect(textoError(contenedor)).toBe(
      'La fecha es obligatoria y no puede ser futura.',
    );
    expect(contenedor.querySelector('#lista-gastos li')).toBeNull();
    expect(totalGastado(contenedor)).toBe('$ 0');
  });
});
