# Evaluación QA · Semana 4

Sitio estático en español para documentar planes y casos de prueba de API y web, resultados de ejecución y recomendaciones. Está construido con HTML, CSS y JavaScript; no requiere instalación ni compilación.

## Contenido

- **Plan de Pruebas API (`pages/plan-pruebas.html`):** presenta `docs/planDePruebas.md`.
- **Casos de Prueba API (`pages/casos-prueba.html`):** carga `docs/casosDePrueba.md`, con búsqueda y controles para expandir/contraer escenarios.
- **Conclusión Test API (`pages/conclusion-ejecucion.html`):** resume los resultados y hallazgos documentados de Postman.
- **recomendaciones al desarrollador (API) (`pages/recomendaciones-desarrollador.html`):** mejoras para validación, autenticación, puertos y CI.
- **Plan de pruebas web (`pages/formato-plan-pruebas-web.html`):** plan automatizado para `http://localhost:4200/inicio`.
- **Casos de Prueba web (`pages/casos-prueba-web.html`):** plantilla de casos con Gherkin y escenarios sugeridos.
- **Colección Postman:** `docs/Evaluación Full Stack Java API semana 4.postman_collection.json` contiene las solicitudes utilizadas para las pruebas API.
- **Casos de Prueba web (`docs/casosDePrueba-web.md`):** documenta los 21 escenarios E2E propuestos para la aplicación web.

## Estructura

```text
.
├── index.html
├── pages/
│   ├── casos-prueba-web.html
│   ├── casos-prueba.html
│   ├── conclusion-ejecucion.html
│   ├── formato-plan-pruebas-web.html
│   ├── plan-pruebas.html
│   └── recomendaciones-desarrollador.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── casos-prueba.js
│       └── plan-pruebas.js
└── docs/
    ├── Evaluación Full Stack Java API semana 4.postman_collection.json
    ├── casosDePrueba-web.md
    ├── casosDePrueba.md
    └── planDePruebas.md
```

Los documentos Markdown de `docs/` son las fuentes de los casos y del plan API. Las páginas que los cargan requieren servir el proyecto por HTTP.

## Ejecución local

### Python 3

1. Abre una terminal en la raíz del proyecto.
2. Ejecuta:

   ```bash
   python3 -m http.server 8000
   ```

3. Visita [http://localhost:8000](http://localhost:8000).
4. Detén el servidor con `Ctrl+C`.

También se puede abrir `index.html` con la extensión Live Server de Visual Studio Code.

## Estado de pruebas

- La ejecución API documentada el 30 de noviembre de 2026 registra 35 casos aprobados y 140/140 aserciones de Postman.
- Los escenarios de la aplicación web son propuestas pendientes de ejecución.
- Las recomendaciones distinguen los hallazgos observados de los controles de seguridad/CI no verificados.

## Dependencias externas

Bootstrap 5.3.3 y Marked 15.0.7 se cargan desde jsDelivr. Se requiere conexión a Internet para que esos recursos externos estén disponibles.
