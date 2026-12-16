import { renderizarApp } from '../main.js';

export function montarApp() {
  document.body.innerHTML = '<div id="app"></div>';
  const contenedor = document.querySelector('#app');
  renderizarApp(contenedor);
  return contenedor;
}

export function enviar(formulario) {
  formulario.dispatchEvent(
    new Event('submit', { bubbles: true, cancelable: true }),
  );
}

export function definirPresupuesto(contenedor, valor) {
  contenedor.querySelector('#presupuesto').value = String(valor);
  enviar(contenedor.querySelector('#form-presupuesto'));
}

export function registrarGasto(contenedor, { monto, categoria, fecha, descripcion = '' }) {
  contenedor.querySelector('[name="monto"]').value = String(monto);
  contenedor.querySelector('[name="categoria"]').value = categoria;
  contenedor.querySelector('[name="fecha"]').value = fecha;
  contenedor.querySelector('[name="descripcion"]').value = descripcion;
  enviar(contenedor.querySelector('#form-gasto'));
}

export function totalGastado(contenedor) {
  return contenedor.querySelector('[data-total-gastado]').textContent;
}

export function loQueQueda(contenedor) {
  return contenedor.querySelector('[data-lo-que-queda]').textContent;
}

export function textoError(contenedor) {
  return contenedor.querySelector('[data-error]').textContent;
}
