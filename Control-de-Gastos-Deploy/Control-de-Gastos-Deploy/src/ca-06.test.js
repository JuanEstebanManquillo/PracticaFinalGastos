import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
  textoError,
  totalGastado,
} from './pruebas/util.js';

function fechaLocal(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}`;
}

describe('CA-06. Rechazar una fecha futura', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra un error y no registra el gasto', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    const manana = new Date();
    manana.setDate(manana.getDate() + 1);

    registrarGasto(contenedor, {
      monto: 10000,
      categoria: 'Otros',
      fecha: fechaLocal(manana),
    });

    expect(textoError(contenedor)).toBe(
      'La fecha es obligatoria y no puede ser futura.',
    );
    expect(contenedor.querySelector('#lista-gastos li')).toBeNull();
    expect(totalGastado(contenedor)).toBe('$ 0');
  });
});
