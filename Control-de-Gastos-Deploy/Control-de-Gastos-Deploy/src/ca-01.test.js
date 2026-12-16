import { beforeEach, describe, expect, it } from 'vitest';
import { renderizarApp } from './main.js';

function montarApp() {
  document.body.innerHTML = '<div id="app"></div>';
  const contenedor = document.querySelector('#app');
  renderizarApp(contenedor);
  return contenedor;
}

function enviar(formulario) {
  formulario.dispatchEvent(
    new Event('submit', { bubbles: true, cancelable: true }),
  );
}

function definirPresupuesto(contenedor, valor) {
  contenedor.querySelector('#presupuesto').value = String(valor);
  enviar(contenedor.querySelector('#form-presupuesto'));
}

function registrarGasto(contenedor, { monto, categoria, fecha, descripcion = '' }) {
  contenedor.querySelector('[name="monto"]').value = String(monto);
  contenedor.querySelector('[name="categoria"]').value = categoria;
  contenedor.querySelector('[name="fecha"]').value = fecha;
  contenedor.querySelector('[name="descripcion"]').value = descripcion;
  enviar(contenedor.querySelector('#form-gasto'));
}

describe('CA-01. Registrar un gasto válido', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra el gasto en la lista y actualiza el total gastado y lo que queda', () => {
    const contenedor = montarApp();
    definirPresupuesto(contenedor, 500000);

    expect(contenedor.querySelector('[data-total-gastado]').textContent).toBe('$ 0');

    registrarGasto(contenedor, {
      monto: 25000,
      categoria: 'Comida',
      fecha: '2026-11-20',
      descripcion: 'Almuerzo',
    });

    const gasto = contenedor.querySelector('#lista-gastos li');

    expect(gasto).not.toBeNull();
    expect(gasto.textContent).toContain('$ 25.000');
    expect(gasto.textContent).toContain('Comida');
    expect(gasto.textContent).toContain('20/11/2026');
    expect(gasto.textContent).toContain('Almuerzo');
    expect(contenedor.querySelector('[data-total-gastado]').textContent).toBe('$ 25.000');
    expect(contenedor.querySelector('[data-lo-que-queda]').textContent).toBe('$ 475.000');
  });
});
