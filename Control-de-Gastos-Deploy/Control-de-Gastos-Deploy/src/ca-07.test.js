import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  totalGastado,
} from './pruebas/util.js';

function fechaLocal(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}`;
}

describe('CA-07. Aceptar la fecha del día', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('registra el gasto con la fecha de hoy', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    registrarGasto(contenedor, {
      monto: 10000,
      categoria: 'Otros',
      fecha: fechaLocal(new Date()),
    });

    expect(contenedor.querySelector('#lista-gastos li')).not.toBeNull();
    expect(totalGastado(contenedor)).toBe('$ 10.000');
  });
});
