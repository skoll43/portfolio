# Diseños del portafolio

Desde la raíz del repositorio, inicia un servidor estático con `python3 -m http.server 3000` y abre [el comparador](http://localhost:3000/designs/). Se puede cambiar de diseño desde la barra superior y alternar entre escritorio y móvil en pantallas grandes.

| Ruta | Diseño |
| --- | --- |
| `designs/editorial/` | Retrato y experiencia en secciones desplegables |
| `designs/red/` | Globo interactivo con animación que respeta las preferencias de movimiento |
| `designs/estudio/` | Tarjetas ilustradas y paneles por categoría |
| `designs/minimal/` | Una columna, enlaces directos y detalles desplegables |

Cada página lee [el mismo JSON](../data/portfolio.es.json) mediante `shared.js`. Para actualizar el contenido, edita ese archivo y recarga la página. Las rutas se resuelven desde el archivo de JavaScript compartido para admitir subdirectorios de GitHub Pages.

El formulario abre un borrador en el cliente de correo del visitante. El visitante revisa el mensaje y decide si lo envía. Las fuentes se sirven desde `fonts/`, junto con sus licencias OFL.
