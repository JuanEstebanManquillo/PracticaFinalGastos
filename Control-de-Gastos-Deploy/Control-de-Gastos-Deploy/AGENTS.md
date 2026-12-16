# Control de gastos

## Propósito
Aplicación web para anotar los gastos del mes y ver cuánto queda del presupuesto
mensual de un estudiante universitario, en pesos colombianos (COP).

## Dónde está la información
- Contexto del producto: `docs/01-contexto.md`
- Qué construir y criterios de aceptación: `SPEC.md`

## Stack
- JavaScript con Vite; pruebas con Vitest en entorno `jsdom`.
- Se pueden agregar dependencias si se justifica en la respuesta.
- Textos de la interfaz en español; montos en COP.

## Comandos
- Ejecutar: `npm run dev`
- Probar: `npm test`
- Compilar: `npm run build`

## Límites
- No modificar `docs/`, `SPEC.md` ni `plantillas/`.
- No implementar nada de la sección «Fuera de alcance» de `SPEC.md`.

## Reglas
- Trabajar un criterio de aceptación a la vez, en el orden de `SPEC.md`.
- Escribir al menos una prueba en `src/` por cada criterio de aceptación implementado.
- Usar una sola función para formatear montos: `$ 1.250.000` y `-$ 10.000`.
- Persistir presupuesto y gastos en `localStorage`.

## Definición de terminado
- Cada criterio de aceptación de `SPEC.md` tiene una prueba que pasa.
- `npm test` y `npm run build` terminan sin errores.
- Las reglas de negocio de `SPEC.md` se cumplen en la interfaz.
