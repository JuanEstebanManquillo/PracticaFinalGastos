/**
 * Muestra una fecha `AAAA-MM-DD` como `DD/MM/AAAA`.
 * Si no hay fecha, devuelve una cadena vacía.
 */
export function formatearFecha(fecha) {
  if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return '';
  }

  const [anio, mes, dia] = fecha.split('-');

  return `${dia}/${mes}/${anio}`;
}

/**
 * Fecha de hoy en el formato del input de fecha (`AAAA-MM-DD`).
 */
export function fechaHoyISO() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}`;
}
