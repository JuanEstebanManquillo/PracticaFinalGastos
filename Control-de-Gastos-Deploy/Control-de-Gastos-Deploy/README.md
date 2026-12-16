# Control de gastos

Aplicación de práctica para registrar gastos de estudiantes universitarios en pesos colombianos, comparar el total con el presupuesto mensual y conservar los movimientos en el navegador.

## Ejecutar
Desde la carpeta que contiene package.json, con Node.js 24 actualizado y npm:

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Para probar un registro, guarda un presupuesto de 500000 COP, añade un almuerzo de 25000 COP y comprueba que el saldo pasa a 475000 COP.

## Verificar
```sh
npm test
npm run build
```

Las pruebas de src/ cubren los 19 criterios CA-01 a CA-19 de SPEC.md. CA-16 también comprueba que una categoría vacía conserve el saldo. Para verificar el diseño visual abre la aplicación a 375 y 1280 px y alterna entre tema claro y oscuro.

## Guías del ejercicio
- docs/01-contexto.md explica el problema y los destinatarios.
- SPEC.md define los requisitos y los criterios de aceptación.
- AGENTS.md y .agents/skills/implementar-spec/SKILL.md orientan el trabajo con el agente.
- plantillas/ conserva las guías suministradas en clase.
- [Publicación desde GitHub web](deploy/README.md) describe cómo cargar el proyecto, activar Pages y reunir la evidencia de CI y CD.

Los gastos y el presupuesto se guardan en localStorage dentro del mismo navegador. La sincronización en la nube corresponde a la propuesta académica de ampliación.

## Entrega

La aplicación se desarrolló a partir del [proyecto de clase de Isaza609](https://github.com/Isaza609/Control-de-Gastos).

- [Repositorio del proyecto](https://github.com/JuanEstebanManquillo/PracticaFinalGastos)
- [Propuesta de entorno inteligente en una página](docs/Entorno_inteligente_control_de_gastos.pdf)
