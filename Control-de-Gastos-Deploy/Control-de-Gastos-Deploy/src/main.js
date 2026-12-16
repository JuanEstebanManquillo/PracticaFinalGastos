import './estilos.css';
import { formatearMonto } from './monto.js';
import { formatearFecha, fechaHoyISO } from './fecha.js';
import { escaparHtml } from './html.js';
import {
  guardarGastos,
  guardarPresupuesto,
  leerGastos,
  leerPresupuesto,
} from './almacenamiento.js';

export const CATEGORIAS = ['Comida', 'Transporte', 'Hogar', 'Ocio', 'Otros'];

export function renderizarApp(contenedor) {
  let presupuesto = leerPresupuesto();
  let gastos = leerGastos();

  const opcionesCategoria = CATEGORIAS.map(
    (categoria) => `<option value="${categoria}">${categoria}</option>`,
  ).join('');

  contenedor.innerHTML = `
    <main class="app">
      <header class="cabecera">
        <h1>Control de gastos</h1>
        <button type="button" class="boton-tema" data-boton-tema>Tema oscuro</button>
      </header>

      <section class="tarjeta" aria-labelledby="titulo-presupuesto">
        <h2 id="titulo-presupuesto">Presupuesto mensual</h2>
        <form id="form-presupuesto">
          <label for="presupuesto">Presupuesto mensual (COP)</label>
          <div class="fila">
            <input id="presupuesto" name="presupuesto" type="number" min="0" step="1" inputmode="numeric" value="${presupuesto > 0 ? presupuesto : ''}" />
            <button type="submit">Guardar presupuesto</button>
          </div>
        </form>
      </section>

      <section class="tarjeta resumen" aria-label="Resumen del mes">
        <p>Presupuesto <strong data-presupuesto></strong></p>
        <p>Total gastado <strong data-total-gastado></strong></p>
        <p>Lo que queda <strong data-lo-que-queda></strong></p>
        <p class="alerta" data-alerta role="alert" hidden></p>
      </section>

      <section class="tarjeta" aria-labelledby="titulo-registrar">
        <h2 id="titulo-registrar">Registrar gasto</h2>
        <form id="form-gasto">
          <label for="monto">Monto (COP)</label>
          <input id="monto" name="monto" type="number" step="1" inputmode="numeric" />

          <label for="categoria">Categoría</label>
          <select id="categoria" name="categoria">${opcionesCategoria}</select>

          <label for="fecha">Fecha</label>
          <input id="fecha" name="fecha" type="date" />

          <label for="descripcion">Descripción (opcional)</label>
          <input id="descripcion" name="descripcion" type="text" />

          <p class="mensaje-error" data-error role="alert" hidden></p>
          <button type="submit">Agregar gasto</button>
        </form>
      </section>

      <section class="tarjeta" aria-labelledby="titulo-gastos">
        <h2 id="titulo-gastos">Gastos</h2>
        <p class="vacio" data-vacio>Todavía no hay gastos.</p>
        <ul id="lista-gastos" class="lista-gastos"></ul>
      </section>
    </main>
  `;

  const formPresupuesto = contenedor.querySelector('#form-presupuesto');
  const inputPresupuesto = contenedor.querySelector('#presupuesto');
  const formGasto = contenedor.querySelector('#form-gasto');
  const listaGastos = contenedor.querySelector('#lista-gastos');
  const totalGastado = contenedor.querySelector('[data-total-gastado]');
  const loQueQueda = contenedor.querySelector('[data-lo-que-queda]');
  const presupuestoMostrado = contenedor.querySelector('[data-presupuesto]');
  const mensajeVacio = contenedor.querySelector('[data-vacio]');
  const mensajeError = contenedor.querySelector('[data-error]');
  const alerta = contenedor.querySelector('[data-alerta]');
  const botonTema = contenedor.querySelector('[data-boton-tema]');

  function aplicarTema(tema) {
    const oscuro = tema === 'oscuro';

    document.documentElement.dataset.tema = tema;
    botonTema.textContent = oscuro ? 'Tema claro' : 'Tema oscuro';
    botonTema.setAttribute('aria-pressed', String(oscuro));
  }

  function calcularTotalGastado() {
    return gastos.reduce((total, gasto) => total + Number(gasto.monto), 0);
  }

  function actualizarResumen() {
    const total = calcularTotalGastado();

    presupuestoMostrado.textContent = formatearMonto(presupuesto);
    totalGastado.textContent = formatearMonto(total);
    loQueQueda.textContent = formatearMonto(presupuesto - total);
  }

  function renderizarGastos() {
    listaGastos.innerHTML = gastos
      .map(
        (gasto) => `
          <li class="gasto">
            <span class="gasto-monto">${formatearMonto(gasto.monto)}</span>
            <span class="gasto-categoria">${escaparHtml(gasto.categoria)}</span>
            <span class="gasto-fecha">${formatearFecha(gasto.fecha)}</span>
            <span class="gasto-descripcion">${escaparHtml(gasto.descripcion ?? '')}</span>
            <button type="button" class="boton-eliminar" data-id="${escaparHtml(gasto.id)}">Eliminar</button>
          </li>
        `,
      )
      .join('');

    mensajeVacio.hidden = gastos.length > 0;
  }

  function actualizarTodo() {
    actualizarResumen();
    renderizarGastos();
    actualizarAlerta();
  }

  function actualizarAlerta() {
    const superado = calcularTotalGastado() > presupuesto;

    alerta.hidden = !superado;

    if (superado) {
      alerta.textContent = 'Superaste el presupuesto mensual.';
    }
  }

  function mostrarError(texto) {
    mensajeError.textContent = texto;
    mensajeError.hidden = false;
  }

  function ocultarError() {
    mensajeError.textContent = '';
    mensajeError.hidden = true;
  }

  formPresupuesto.addEventListener('submit', (evento) => {
    evento.preventDefault();
    presupuesto = Number(inputPresupuesto.value) || 0;
    guardarPresupuesto(presupuesto);
    actualizarTodo();
  });

  formGasto.addEventListener('submit', (evento) => {
    evento.preventDefault();
    ocultarError();

    const monto = Number(contenedor.querySelector('[name="monto"]').value);

    if (!Number.isInteger(monto) || monto <= 0) {
      mostrarError('El monto debe ser un número entero mayor que 0.');
      return;
    }

    const fecha = contenedor.querySelector('[name="fecha"]').value;

    if (!fecha || fecha > fechaHoyISO()) {
      mostrarError('La fecha es obligatoria y no puede ser futura.');
      return;
    }

    const categoria = contenedor.querySelector('[name="categoria"]').value;
    if (!CATEGORIAS.includes(categoria)) {
      mostrarError('Selecciona una categoría de la lista.');
      return;
    }

    const gasto = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      monto,
      categoria,
      fecha,
      descripcion: contenedor.querySelector('[name="descripcion"]').value.trim(),
    };

    gastos.push(gasto);
    guardarGastos(gastos);
    formGasto.reset();
    actualizarTodo();
  });

  listaGastos.addEventListener('click', (evento) => {
    const boton = evento.target.closest('.boton-eliminar');

    if (!boton) {
      return;
    }

    const confirmado = window.confirm(
      '¿Eliminar este gasto? No se puede recuperar.',
    );

    if (!confirmado) {
      return;
    }

    gastos = gastos.filter((gasto) => gasto.id !== boton.dataset.id);
    guardarGastos(gastos);
    actualizarTodo();
  });

  botonTema.addEventListener('click', () => {
    const temaActual = document.documentElement.dataset.tema;

    aplicarTema(temaActual === 'oscuro' ? 'claro' : 'oscuro');
  });

  aplicarTema('claro');
  actualizarTodo();
}

const contenedorApp = document.querySelector('#app');

if (contenedorApp) {
  renderizarApp(contenedorApp);
}
