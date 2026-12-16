const CLAVE_PRESUPUESTO = 'control-gastos:presupuesto';
const CLAVE_GASTOS = 'control-gastos:gastos';

export function leerPresupuesto() {
  const guardado = Number(localStorage.getItem(CLAVE_PRESUPUESTO));

  return Number.isFinite(guardado) && guardado > 0 ? guardado : 0;
}

export function guardarPresupuesto(presupuesto) {
  localStorage.setItem(CLAVE_PRESUPUESTO, String(presupuesto));
}

export function leerGastos() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_GASTOS));

    return Array.isArray(guardados) ? guardados : [];
  } catch {
    return [];
  }
}

export function guardarGastos(gastos) {
  localStorage.setItem(CLAVE_GASTOS, JSON.stringify(gastos));
}
