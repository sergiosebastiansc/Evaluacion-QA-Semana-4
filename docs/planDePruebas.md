# Plan de Pruebas API

## 1. Identificación

| Dato | Definición |
|---|---|
| Sistema bajo prueba | API REST de candidatos, comentarios y adjuntos |
| Herramienta de ejecución registrada | Postman Collection Runner |
| Entorno registrado | Servicios locales: candidatos `http://localhost:8081`, adjuntos `http://localhost:8082`, comentarios `http://localhost:8083` |
| Fecha de ejecución documentada | 30 de noviembre de 2026 |
| Colección | `docs/Evaluación Full Stack Java API semana 4.postman_collection.json` |
| Evidencia de ejecución | `docs/casosDePrueba.md` |

## 2. Objetivo

Comprobar las operaciones REST de consulta, creación, actualización y eliminación en los módulos de candidatos, comentarios y adjuntos. Verificar códigos HTTP y respuestas JSON para flujos correctos, datos inválidos y recursos inexistentes.

## 3. Alcance

### Incluido

- Métodos GET, POST, PUT y DELETE de los tres módulos.
- Listados y consultas individuales, incluida la consulta de candidatos con datos relacionados.
- Validación de cuerpos vacíos y tratamiento de identificadores inválidos o inexistentes.
- Código HTTP, estructura de respuesta y mensajes de error según los casos definidos.

### No cubierto por esta ejecución

- Autenticación, autorización, control de acceso y pruebas de seguridad.
- Carga, rendimiento, concurrencia, resiliencia o compatibilidad de clientes.
- Despliegue productivo, bases de datos externas y configuración de Jenkins.

## 4. Estrategia

1. Levantar los tres servicios y confirmar que las URLs base de la colección apuntan al entorno requerido.
2. Ejecutar los casos positivos y negativos de la colección con datos de prueba controlados.
3. Comparar el código y cuerpo HTTP observados con los resultados esperados.
4. Registrar fecha, estado, respuesta obtenida y evidencia en cada caso.
5. Repetir los casos afectados después de corregir hallazgos.

## 5. Criterios de entrada y salida

### Entrada

- Servicios disponibles y URLs base configuradas.
- Colección y datos de prueba revisados.
- Casos con precondiciones claras y datos reproducibles.

### Salida

- Casos priorizados ejecutados y resultados documentados.
- Hallazgos y desviaciones comunicados con evidencia.
- Conclusión limitada al alcance, entorno y fecha de ejecución descritos.

## 6. Resultado de ejecución documentado

La ejecución del 30 de noviembre de 2026 registró 35 casos: 19 positivos y 16 negativos. El resumen de `casosDePrueba.md` informa 35 aprobados, 0 fallidos y 0 no ejecutados; el Collection Runner reporta 140/140 aserciones aprobadas en 36 peticiones.

El estado aprobado representa el cumplimiento de los criterios configurados en la colección, no la ausencia de aspectos mejorables. Tres pruebas de identificador malformado recibieron HTTP 500; conviene responder con HTTP 400 y un mensaje de validación controlado.

## 7. Riesgos y supuestos

| Riesgo o supuesto | Tratamiento |
|---|---|
| Los servicios usan puertos locales fijos | Parametrizar URLs por entorno y reservar puertos de forma explícita en ejecución local y CI |
| La colección no configura autenticación | La seguridad no queda validada; confirmar requisitos de acceso y agregar pruebas de autenticación/autorización |
| Errores internos pueden exponer fallos de validación | Convertir entradas malformadas en respuestas 4xx consistentes y sin trazas internas |
| Un resultado de Postman no representa toda la calidad de la API | Complementar con pruebas de seguridad, carga, integración y despliegue según el riesgo |

## 8. Reporte

Registrar para cada ciclo la versión, entorno, URLs, fecha, herramienta y colección utilizadas, resultados por caso, aserciones, defectos, evidencia y riesgos pendientes. No extrapolar los resultados de esta ejecución local a otros entornos.
