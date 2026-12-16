/**
 * Única función para mostrar montos.
 * Formas válidas: `$ 1.250.000`, `-$ 10.000`, `$ 0`.
 */
export function formatearMonto(valor) {
  const numero = Math.trunc(Number(valor));

  if (!Number.isFinite(numero)) {
    return '$ 0';
  }

  const signo = numero < 0 ? '-' : '';
  const digitos = String(Math.abs(numero)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `${signo}$ ${digitos}`;
}
