# Publicar el control de gastos desde GitHub web

## 1. Comprobar la aplicación

En PowerShell, abre la carpeta que contiene package.json. Usa Node.js 24 actualizado. Ejecuta cada comando por separado.

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build
npm.cmd run dev
```

Abre la dirección de Vite. Guarda un presupuesto ficticio de 500000 y un almuerzo de 25000. El saldo debe ser $ 475.000. Recarga, elimina el almuerzo con confirmación y vuelve a recargar. El saldo debe regresar a $ 500.000.

## 2. Preparar el repositorio existente

Abre [PracticaFinalGastos](https://github.com/JuanEstebanManquillo/PracticaFinalGastos) con la cuenta que administra el proyecto. La práctica pide un repositorio público y la rama main. En Settings → Pages → Build and deployment → Source selecciona GitHub Actions.

## 3. Subir el contenido a main

Extrae el ZIP. En Code → Add file → Upload files, arrastra el contenido de Control-de-Gastos-Deploy. Deja el archivo de flujo para el paso siguiente. En un repositorio vacío, usa el enlace «uploading an existing file» de Quick setup. Verifica que package.json, package-lock.json e index.html aparezcan en la raíz y que src/ conserve sus subcarpetas.

Incluye .gitignore y .gitattributes. Si el navegador omite algún archivo con punto inicial, créalo desde Add file → Create new file con su ruta y contenido originales. Comprueba también .agents/skills/implementar-spec/SKILL.md. Guarda en main con el mensaje `feat: initial expense management application`.

## 4. Activar el flujo

Abre .github/workflows/ci-cd.yml de la carpeta extraída en el editor. Copia el texto completo. En GitHub usa Code → Add file → Create new file, escribe esa misma ruta y pega el contenido manteniendo la sangría. Guarda directamente en main con el mensaje `ci: configure automated CI/CD pipeline`. Si el archivo ya se cargó correctamente, abre la ejecución en Actions. Si existía una versión anterior, edítala en esa misma ruta y guarda los cambios.

## 5. Comprobar y documentar la publicación

En Actions → CI/CD abre la ejecución del último cambio en main. Comprueba que CI y CD aparecen en verde y toma una captura en la que se vean ambos trabajos. Abre el enlace de CD o Settings → Pages → Visit site y copia la dirección que muestra GitHub.

En la URL pública repite la prueba del almuerzo. Al recargar, comprueba el saldo y la persistencia antes y después de eliminar el movimiento. El almacenamiento del navegador corresponde a la dirección del sitio. Los datos de la prueba local y la pública se guardan por separado.

## Explicación para la entrega

La integración continua (CI) instala las versiones de las dependencias fijadas en package-lock.json, ejecuta las pruebas del control de gastos y compila la aplicación con Vite. Cuando estos pasos terminan correctamente, CI empaqueta dist/ como un artefacto. El despliegue continuo (CD) depende de CI y publica ese mismo artefacto en GitHub Pages. Si una prueba o la compilación falla, el flujo se detiene antes de publicar esa revisión.

Entrega el enlace del repositorio, la dirección pública verificada, la captura real de Actions y la explicación anterior. El escrito sobre agentes se encuentra en docs/Entorno_inteligente_control_de_gastos.pdf.

## Si surge un problema

- Si Actions no muestra el flujo, verifica el nombre .github/workflows/ci-cd.yml y la rama main.
- Si CI falla, abre el primer paso rojo y revisa el mensaje. Si falla npm ci, confirma que ambos archivos de paquetes estén en la raíz.
- Si CD falla, comprueba el origen GitHub Actions en Pages y los permisos del trabajo CD.
- Si la página aparece en blanco, abre la URL exacta de CD y confirma que vite.config.js conserva la opción de rutas relativas.

[Documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Inventario de publicación

```text
.agents/skills/implementar-spec/SKILL.md
.gitattributes
.github/workflows/ci-cd.yml
.gitignore
AGENTS.md
README.md
SPEC.md
deploy/README.md
docs/01-contexto.md
docs/Entorno_inteligente_control_de_gastos.pdf
index.html
package-lock.json
package.json
plantillas/plantilla-agents.md
plantillas/plantilla-contexto.md
plantillas/plantilla-regla.md
plantillas/plantilla-skill.md
plantillas/plantilla-spec.md
src/almacenamiento.js
src/ca-01.test.js
src/ca-02.test.js
src/ca-03.test.js
src/ca-04.test.js
src/ca-05.test.js
src/ca-06.test.js
src/ca-07.test.js
src/ca-08.test.js
src/ca-09.test.js
src/ca-10.test.js
src/ca-11.test.js
src/ca-12.test.js
src/ca-13.test.js
src/ca-14.test.js
src/ca-15.test.js
src/ca-16.test.js
src/ca-17.test.js
src/ca-18.test.js
src/ca-19.test.js
src/estilos.css
src/fecha.js
src/html.js
src/main.js
src/monto.js
src/pruebas/util.js
vite.config.js
```
