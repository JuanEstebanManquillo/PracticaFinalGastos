import { beforeEach, describe, expect, it } from 'vitest';
import {
  definirPresupuesto,
  montarApp,
  registrarGasto,
} from './pruebas/util.js';

describe('CA-16. Usar solo las categorías definidas', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('conserva el saldo si falta una categoría válida', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);
    registrarGasto(contenedor, {
      monto: 12000,
      categoria: '',
      fecha: '2026-11-20',
    });

    expect(contenedor.querySelector('[data-error]').textContent).toContain('categoría');
    expect(contenedor.querySelectorAll('.gasto')).toHaveLength(0);
    expect(contenedor.querySelector('[data-lo-que-queda]').textContent).toBe('$ 500.000');
  });

  it('ofrece solo las cinco categorías y guarda Hogar', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    const opciones = Array.from(
      contenedor.querySelectorAll('[name="categoria"] option'),
    ).map((opcion) => opcion.textContent);

    expect(opciones).toEqual(['Comida', 'Transporte', 'Hogar', 'Ocio', 'Otros']);

    registrarGasto(contenedor, {
      monto: 12000,
      categoria: 'Hogar',
      fecha: '2026-11-20',
    });

    expect(contenedor.querySelector('.gasto-categoria').textContent).toBe('Hogar');
  });
});
