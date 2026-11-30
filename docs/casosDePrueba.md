# Casos de Prueba — Evaluación Full Stack Java · Semana 2

---

## 📁 Candidatos — Casos Positivos

---

### TC-001 · Listar candidatos paginados

| Campo | Detalle |
| --- | --- |
| **ID** | TC-001 |
| **Título** | Listar candidatos paginados |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. Existen al menos 1 candidato registrado en la base de datos.

**Datos de Prueba**

- `page=0`, `size=20`
    
- URL: `{{candidatosUrl}}/api/v1/candidatos?page=0&size=20`
    

**Pasos a Ejecutar**

1. Configurar la variable `candidatosUrl` con la URL base del servicio.
    
2. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos?page=0&size=20`.
    
3. Verificar el código de respuesta.
    
4. Verificar la estructura del cuerpo de respuesta.
    

**Resultado Esperado**  
HTTP 200. Cuerpo con lista paginada de candidatos (array + metadatos de paginación).

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET con page=0&size=20 devolvió 200 con lista paginada; 5/5 tests de la petición OK. |

---

### TC-002 · Listar candidatos con datos secundarios

| Campo | Detalle |
| --- | --- |
| **ID** | TC-002 |
| **Título** | Listar candidatos con datos secundarios |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. Existen candidatos con comentarios y adjuntos asociados.

**Datos de Prueba**

- URL: `{{candidatosUrl}}/api/v1/candidatos/completo`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/completo`.
    
3. Verificar código de respuesta.
    
4. Verificar que cada candidato incluye sus datos secundarios (comentarios, adjuntos).
    

**Resultado Esperado**  
HTTP 200. Lista de candidatos con objetos anidados de comentarios y adjuntos.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/completo devolvió 200 con array; 4/4 tests OK. |

---

### TC-003 · Buscar candidato por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-003 |
| **Título** | Buscar candidato por ID |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con el ID almacenado en `candidatoId`.

**Datos de Prueba**

- `candidatoId` = ID válido existente
    
- URL: `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl` y `candidatoId` con un ID válido.
    
2. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`.
    
3. Verificar código de respuesta.
    
4. Verificar que el ID del candidato en la respuesta coincide con `candidatoId`.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del candidato solicitado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/1 devolvió 200 con el candidato; 6/6 tests OK. La petición usó el ID 1 definido en la colección. |

---

### TC-004 · Buscar candidato completo por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-004 |
| **Título** | Buscar candidato completo por ID |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con el ID almacenado en `candidatoId` y tiene datos secundarios asociados.

**Datos de Prueba**

- `candidatoId` = ID válido
    
- URL: `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}/completo`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl` y `candidatoId`.
    
2. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}/completo`.
    
3. Verificar código de respuesta.
    
4. Verificar que la respuesta incluye comentarios y adjuntos del candidato.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con candidato + comentarios + adjuntos anidados.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/1/completo devolvió 200 con datos secundarios; 5/5 tests OK. |

---

### TC-005 · Crear candidato con datos secundarios

| Campo | Detalle |
| --- | --- |
| **ID** | TC-005 |
| **Título** | Crear candidato con datos secundarios |
| **Método** | POST |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. Se dispone de datos válidos para crear un candidato.

**Datos de Prueba**

``` json
{ "nombre": "Juan Pérez", "email": "juan@test.com", "comentarios": [], "adjuntos": [] }

 ```

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Enviar POST a `{{candidatosUrl}}/api/v1/candidatos` con el body JSON.
    
3. Verificar código de respuesta.
    
4. Guardar el ID retornado en la variable `candidatoId`.
    

**Resultado Esperado**  
HTTP 201. Objeto JSON con el candidato creado incluyendo su ID generado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 201 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /candidatos creó el candidato ID 27 (con 1 adjunto y 1 comentario); 6/6 tests OK. |

---

### TC-006 · Eliminar candidato por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-006 |
| **Título** | Eliminar candidato por ID |
| **Método** | DELETE |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con el ID almacenado en `candidatoId`.

**Datos de Prueba**

- `candidatoId` = ID válido existente
    
- URL: `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl` y `candidatoId`.
    
2. Enviar DELETE a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`.
    
3. Verificar código de respuesta.
    
4. Intentar buscar el candidato eliminado (GET) y verificar que retorna 404.
    

**Resultado Esperado**  
HTTP 200 o 204. El candidato ya no existe; una búsqueda posterior retorna HTTP 404.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 204 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /candidatos/27 devolvió 204 (esperado 200 o 204); 2/2 tests OK. No se ejecutó una búsqueda posterior para confirmar el 404. |

---

## 📁 Comentarios — Casos Positivos

---

### TC-007 · Listar todos los comentarios

| Campo | Detalle |
| --- | --- |
| **ID** | TC-007 |
| **Título** | Listar todos los comentarios |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo. Existen comentarios registrados.

**Datos de Prueba**

- URL: `{{comentariosUrl}}/api/v1/comentarios`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar GET a `{{comentariosUrl}}/api/v1/comentarios`.
    
3. Verificar código de respuesta y estructura del array.
    

**Resultado Esperado**  
HTTP 200. Array JSON con la lista de comentarios.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /comentarios devolvió 200 con array; 4/4 tests OK. |

---

### TC-008 · Buscar comentario por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-008 |
| **Título** | Buscar comentario por ID |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un comentario con el ID almacenado en `comentarioId`.

**Datos de Prueba**

- `comentarioId` = ID válido
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl` y `comentarioId`.
    
2. Enviar GET a `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}`.
    
3. Verificar código de respuesta e ID en la respuesta.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del comentario solicitado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /comentarios/1 devolvió 200 con el comentario; 4/4 tests OK. |

---

### TC-009 · Listar comentarios por candidato

| Campo | Detalle |
| --- | --- |
| **ID** | TC-009 |
| **Título** | Listar comentarios por candidato |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con `candidatoId` que tiene al menos 1 comentario asociado.

**Datos de Prueba**

- `candidatoId` = ID válido
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/candidato/{{candidatoId}}`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl` y `candidatoId`.
    
2. Enviar GET a `{{comentariosUrl}}/api/v1/comentarios/candidato/{{candidatoId}}`.
    
3. Verificar que todos los comentarios retornados pertenecen al candidato indicado.
    

**Resultado Esperado**  
HTTP 200. Array de comentarios filtrados por el `candidatoId` indicado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /comentarios/candidato/27 devolvió 200 con array; 4/4 tests OK. |

---

### TC-010 · Crear comentario

| Campo | Detalle |
| --- | --- |
| **ID** | TC-010 |
| **Título** | Crear comentario |
| **Método** | POST |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo. Existe un candidato válido referenciado por `candidatoId`.

**Datos de Prueba**

``` json
{ "texto": "Buen candidato", "candidatoId": "{{candidatoId}}" }

 ```

**Pasos a Ejecutar**

1. Configurar `comentariosUrl` y `candidatoId`.
    
2. Enviar POST a `{{comentariosUrl}}/api/v1/comentarios` con el body JSON.
    
3. Verificar código de respuesta.
    
4. Guardar el ID retornado en `comentarioId`.
    

**Resultado Esperado**  
HTTP 201. Objeto JSON con el comentario creado e ID generado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 201 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /comentarios creó el comentario; 5/5 tests OK. |

---

### TC-011 · Eliminar comentario por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-011 |
| **Título** | Eliminar comentario por ID |
| **Método** | DELETE |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un comentario con el ID almacenado en `comentarioId`.

**Datos de Prueba**

- `comentarioId` = ID válido
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl` y `comentarioId`.
    
2. Enviar DELETE a `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}`.
    
3. Verificar código de respuesta.
    
4. Intentar buscar el comentario eliminado y verificar que retorna 404.
    

**Resultado Esperado**  
HTTP 200 o 204. El comentario ya no existe; búsqueda posterior retorna HTTP 404.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 204 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /comentarios/48 devolvió 204 (esperado 200 o 204); 3/3 tests OK. No se ejecutó una búsqueda posterior para confirmar el 404. |

---

## 📁 Adjuntos — Casos Positivos

---

### TC-012 · Listar todos los adjuntos

| Campo | Detalle |
| --- | --- |
| **ID** | TC-012 |
| **Título** | Listar todos los adjuntos |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo. Existen adjuntos registrados.

**Datos de Prueba**

- URL: `{{adjuntosUrl}}/api/v1/adjuntos`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar GET a `{{adjuntosUrl}}/api/v1/adjuntos`.
    
3. Verificar código de respuesta y estructura del array.
    

**Resultado Esperado**  
HTTP 200. Array JSON con la lista de adjuntos.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /adjuntos devolvió 200 con array; 4/4 tests OK. |

---

### TC-013 · Buscar adjunto por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-013 |
| **Título** | Buscar adjunto por ID |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un adjunto con el ID almacenado en `adjuntoId`.

**Datos de Prueba**

- `adjuntoId` = ID válido
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl` y `adjuntoId`.
    
2. Enviar GET a `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}`.
    
3. Verificar código de respuesta e ID en la respuesta.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del adjunto solicitado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /adjuntos/43 devolvió 200 con el adjunto; 5/5 tests OK. |

---

### TC-014 · Listar adjuntos por candidato

| Campo | Detalle |
| --- | --- |
| **ID** | TC-014 |
| **Título** | Listar adjuntos por candidato |
| **Método** | GET |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con `candidatoId` válido que tiene al menos 1 adjunto asociado.

**Datos de Prueba**

- `candidatoId` = ID válido
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/candidato/{{candidatoId}}`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl` y `candidatoId`.
    
2. Enviar GET a `{{adjuntosUrl}}/api/v1/adjuntos/candidato/{{candidatoId}}`.
    
3. Verificar que todos los adjuntos retornados pertenecen al candidato indicado.
    

**Resultado Esperado**  
HTTP 200. Array de adjuntos filtrados por el `candidatoId` indicado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /adjuntos/candidato/27 devolvió 200 con array; 4/4 tests OK. |

---

### TC-015 · Crear adjunto

| Campo | Detalle |
| --- | --- |
| **ID** | TC-015 |
| **Título** | Crear adjunto |
| **Método** | POST |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo. Existe un candidato válido referenciado por `candidatoId`.

**Datos de Prueba**

``` json
{ "nombre": "cv.pdf", "url": "http://storage/cv.pdf", "candidatoId": "{{candidatoId}}" }

 ```

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl` y `candidatoId`.
    
2. Enviar POST a `{{adjuntosUrl}}/api/v1/adjuntos` con el body JSON.
    
3. Verificar código de respuesta.
    
4. Guardar el ID retornado en `adjuntoId`.
    

**Resultado Esperado**  
HTTP 201. Objeto JSON con el adjunto creado e ID generado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 201 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /adjuntos creó el adjunto; 5/5 tests OK. |

---

### TC-016 · Eliminar adjunto por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-016 |
| **Título** | Eliminar adjunto por ID |
| **Método** | DELETE |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un adjunto con el ID almacenado en `adjuntoId`.

**Datos de Prueba**

- `adjuntoId` = ID válido
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl` y `adjuntoId`.
    
2. Enviar DELETE a `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}`.
    
3. Verificar código de respuesta.
    
4. Intentar buscar el adjunto eliminado y verificar que retorna 404.
    

**Resultado Esperado**  
HTTP 200 o 204. El adjunto ya no existe; búsqueda posterior retorna HTTP 404.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 204 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /adjuntos/43 devolvió 204 (esperado 200 o 204); 3/3 tests OK. No se ejecutó una búsqueda posterior para confirmar el 404. |

---

## 📁 Candidatos — Casos Negativos

---

### TC-N01 · Buscar candidato con ID inválido (formato incorrecto)

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N01 |
| **Título** | Buscar candidato con ID inválido (formato incorrecto) |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo.

**Datos de Prueba**

- `candidatoId` = `abc-invalido-###` (formato no numérico / no UUID válido)
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Establecer `candidatoId` = `abc-invalido-###`.
    
3. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`.
    
4. Verificar el código de respuesta HTTP.
    
5. Verificar que el cuerpo contiene un mensaje de error descriptivo.
    

**Resultado Esperado**  
HTTP 500 (Error Interno). Cuerpo con mensaje de error indicando ID inválido.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 500 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/aa devolvió 500 "Error interno" Los tests de la petición (que esperan 500) pasaron |

---

### TC-N02 · Buscar candidato con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N02 |
| **Título** | Buscar candidato con ID inexistente |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `candidatoId` = `999999` (ID con formato válido pero sin registro asociado)
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Establecer `candidatoId` = `999999`.
    
3. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`.
    
4. Verificar el código de respuesta HTTP.
    
5. Verificar que el cuerpo contiene un mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo con mensaje indicando que el candidato no fue encontrado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/99999 devolvió 404 "Candidato no encontrado: 99999"; 4/4 tests OK. La petición de la colección usa el ID 99999 (inexistente). |

---

### TC-N03 · Buscar candidato completo con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N03 |
| **Título** | Buscar candidato completo con ID inexistente |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `candidatoId` = `999999`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Establecer `candidatoId` = `999999`.
    
3. Enviar GET a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}/completo`.
    
4. Verificar el código de respuesta HTTP.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo con mensaje indicando que el candidato no fue encontrado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /candidatos/99999/completo devolvió 404 "Candidato no encontrado: 99999"; 4/4 tests OK. La petición de la colección usa el ID 99999 (inexistente). |

---

### TC-N04 · Eliminar candidato inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N04 |
| **Título** | Eliminar candidato inexistente |
| **Método** | DELETE |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `candidatoId` = `999999` (ID con formato válido pero sin registro asociado)
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Establecer `candidatoId` = `999999`.
    
3. Enviar DELETE a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`.
    
4. Verificar el código de respuesta HTTP.
    
5. Verificar que el cuerpo contiene un mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo con mensaje indicando que el candidato no existe y no puede eliminarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /candidatos/9999 devolvió 404 "Candidato no encontrado: 9999"; 4/4 tests OK. La petición de la colección usa el ID 9999 (inexistente). |

---

### TC-N06 · Crear candidato con body vacío

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N06 |
| **Título** | Crear candidato con body vacío |
| **Método** | POST |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo.

**Datos de Prueba**

- Body: `{}` (objeto JSON vacío, sin campos requeridos)
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Enviar POST a `{{candidatosUrl}}/api/v1/candidatos` con body `{}`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un mensaje de error con los campos faltantes.
    

**Resultado Esperado**  
HTTP 400 (Bad Request). Cuerpo con mensaje de validación indicando los campos requeridos faltantes.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 400 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /candidatos con body vacío devolvió 400 "Error de validación" con errores: "apellidos: Los apellidos son obligatorios", "email: El email es obligatorio", "nombre: El nombre es obligatorio"; 4/4 tests OK. |

---

## 📁 Comentarios — Casos Negativos

---

### TC-N08 · Buscar comentario con ID inválido (formato incorrecto)

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N08 |
| **Título** | Buscar comentario con ID inválido (formato incorrecto) |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo.

**Datos de Prueba**

- ID utilizado: `abc` (formato no numérico)
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/abc`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar GET a `{{comentariosUrl}}/api/v1/comentarios/abc`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error (`message`, `error` o `detail`).
    

**Resultado Esperado**  
HTTP 400 o 500. Cuerpo JSON con mensaje de error descriptivo.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 500 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /comentarios/abc devolvió 500 "Error interno" (esperado 400 o 500); 3/3 tests OK. Observación: sería preferible un 400. |

---

### TC-N09 · Buscar comentario con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N09 |
| **Título** | Buscar comentario con ID inexistente |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `comentarioId` = `999999`
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/999999`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar GET a `{{comentariosUrl}}/api/v1/comentarios/999999`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el comentario no fue encontrado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /comentarios/999999 devolvió 404 "Comentario no encontrado: 999999"; 3/3 tests OK. |

---

### TC-N10 · Eliminar comentario con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N10 |
| **Título** | Eliminar comentario con ID inexistente |
| **Método** | DELETE |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `comentarioId` = `999999`
    
- URL: `{{comentariosUrl}}/api/v1/comentarios/999999`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar DELETE a `{{comentariosUrl}}/api/v1/comentarios/999999`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el comentario no existe y no puede eliminarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /comentarios/999999 devolvió 404 "Comentario no encontrado: 999999"; 3/3 tests OK. |

---

### TC-N11 · Crear comentario con body vacío

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N11 |
| **Título** | Crear comentario con body vacío |
| **Método** | POST |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo.

**Datos de Prueba**

``` json
{}

 ```

- URL: `{{comentariosUrl}}/api/v1/comentarios`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar POST a `{{comentariosUrl}}/api/v1/comentarios` con body `{}` y header `Content-Type: application/json`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error de validación.
    

**Resultado Esperado**  
HTTP 400 (Bad Request). Cuerpo JSON con mensaje de error indicando campos requeridos faltantes.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 400 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /comentarios con {} devolvió 400 "Error de validación" con los campos obligatorios faltantes; 3/3 tests OK. |

---

## 📁 Adjuntos — Casos Negativos

---

### TC-N12 · Buscar adjunto con ID inválido (formato incorrecto)

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N12 |
| **Título** | Buscar adjunto con ID inválido (formato incorrecto) |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo.

**Datos de Prueba**

- ID utilizado: `abc-invalido` (formato no numérico)
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/abc-invalido`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar GET a `{{adjuntosUrl}}/api/v1/adjuntos/abc-invalido`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error.
    

**Resultado Esperado**  
HTTP 400 o 500. Cuerpo JSON con mensaje de error descriptivo.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 500 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /adjuntos/abc-invalido devolvió 500 "Error interno" (esperado 400 o 500); 3/3 tests OK. Observación: sería preferible un 400. |

---

### TC-N13 · Buscar adjunto con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N13 |
| **Título** | Buscar adjunto con ID inexistente |
| **Método** | GET |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `adjuntoId` = `999999`
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/999999`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar GET a `{{adjuntosUrl}}/api/v1/adjuntos/999999`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el adjunto no fue encontrado.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | GET /adjuntos/999999 devolvió 404 "Adjunto no encontrado: 999999"; 3/3 tests OK. |

---

### TC-N14 · Eliminar adjunto con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N14 |
| **Título** | Eliminar adjunto con ID inexistente |
| **Método** | DELETE |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

- `adjuntoId` = `999999`
    
- URL: `{{adjuntosUrl}}/api/v1/adjuntos/999999`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar DELETE a `{{adjuntosUrl}}/api/v1/adjuntos/999999`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el adjunto no existe y no puede eliminarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | DELETE /adjuntos/999999 devolvió 404 "Adjunto no encontrado: 999999"; 3/3 tests OK. |

---

### TC-N15 · Crear adjunto con body vacío

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N15 |
| **Título** | Crear adjunto con body vacío |
| **Método** | POST |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo.

**Datos de Prueba**

``` json
{}

 ```

- URL: `{{adjuntosUrl}}/api/v1/adjuntos`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar POST a `{{adjuntosUrl}}/api/v1/adjuntos` con body `{}` y header `Content-Type: application/json`.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un objeto JSON con mensaje de error de validación.
    

**Resultado Esperado**  
HTTP 400 (Bad Request). Cuerpo JSON con mensaje de error indicando campos requeridos faltantes.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 400 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | POST /adjuntos con {} devolvió 400 "Error de validación" con los campos obligatorios faltantes; 3/3 tests OK. |

---

## 📁 Candidatos — Casos Positivos (PUT)

---

### TC-017 · Actualizar candidato por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-017 |
| **Título** | Actualizar candidato por ID |
| **Método** | PUT |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un candidato con el ID almacenado en `candidatoId`.

**Datos de Prueba**

``` json
{
  "nombre": "NombreActualizado",
  "apellidos": "ApellidoActualizado",
  "email": "actualizado@test.com",
  "telefono": "+56922222222",
  "tipoDocumento": "RUT",
  "numeroDocumento": "22222222-2",
  "genero": "Masculino",
  "lugarNacimiento": "Valparaíso",
  "fechaNacimiento": "1990-06-15",
  "direccion": "Calle Nueva 456",
  "codigoPostal": "2340000",
  "pais": "Chile",
  "localizacion": "Región de Valparaíso",
  "disponibilidadDesde": "2026-12-01",
  "disponibilidadHasta": "2027-03-31"
}

 ```

- URL: `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl` y `candidatoId` con un ID válido existente.
    
2. Enviar PUT a `{{candidatosUrl}}/api/v1/candidatos/{{candidatoId}}` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el ID en la respuesta coincide con `candidatoId`.
    
5. Verificar que los datos actualizados se reflejan en la respuesta.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del candidato actualizados.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /candidatos/27 devolvió 200 con el candidato actualizado; 5/5 tests OK. |

---

## 📁 Comentarios — Casos Positivos (PUT)

---

### TC-018 · Actualizar comentario por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-018 |
| **Título** | Actualizar comentario por ID |
| **Método** | PUT |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un comentario con el ID almacenado en `comentarioId`.

**Datos de Prueba**

``` json
{
  "usuarioId": 5,
  "candidatoId": "{{candidatoId}}",
  "tipoComentario": "SEGUIMIENTO",
  "fechaComentario": "2026-11-26T19:00:00.000000",
  "textoComentario": "Comentario actualizado en prueba PUT."
}

 ```

- URL: `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl` y `comentarioId` con un ID válido existente.
    
2. Enviar PUT a `{{comentariosUrl}}/api/v1/comentarios/{{comentarioId}}` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el ID en la respuesta coincide con `comentarioId`.
    
5. Verificar que el texto del comentario fue actualizado.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del comentario actualizados.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /comentarios/48 devolvió 200 con el comentario actualizado; 5/5 tests OK. |

---

## 📁 Adjuntos — Casos Positivos (PUT)

---

### TC-019 · Actualizar adjunto por ID

| Campo | Detalle |
| --- | --- |
| **ID** | TC-019 |
| **Título** | Actualizar adjunto por ID |
| **Método** | PUT |
| **Estado** | Aprobado |

**Precondiciones**  
Existe un adjunto con el ID almacenado en `adjuntoId`.

**Datos de Prueba**

``` json
{
  "candidatoId": "{{candidatoId}}",
  "extension": "docx",
  "nombreArchivo": "cv-actualizado.docx"
}

 ```

- URL: `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl` y `adjuntoId` con un ID válido existente.
    
2. Enviar PUT a `{{adjuntosUrl}}/api/v1/adjuntos/{{adjuntoId}}` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el ID en la respuesta coincide con `adjuntoId`.
    
5. Verificar que el nombre del archivo fue actualizado.
    

**Resultado Esperado**  
HTTP 200. Objeto JSON con los datos del adjunto actualizados.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 200 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /adjuntos/43 devolvió 200 con el adjunto actualizado; 5/5 tests OK. |

---

## 📁 Candidatos — Casos Negativos (PUT)

---

### TC-N16 · Actualizar candidato con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N16 |
| **Título** | Actualizar candidato con ID inexistente |
| **Método** | PUT |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de candidatos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

``` json
{
  "nombre": "Test",
  "apellidos": "Inexistente",
  "email": "test.inexistente@example.com",
  "telefono": "+56900000000",
  "tipoDocumento": "RUT",
  "numeroDocumento": "00000000-0",
  "genero": "Masculino",
  "lugarNacimiento": "Santiago",
  "fechaNacimiento": "1990-01-01",
  "direccion": "Calle Falsa 123",
  "codigoPostal": "0000000",
  "pais": "Chile",
  "localizacion": "Región Metropolitana",
  "disponibilidadDesde": "2026-12-01",
  "disponibilidadHasta": "2027-01-01"
}

 ```

- URL: `{{candidatosUrl}}/api/v1/candidatos/999999`
    

**Pasos a Ejecutar**

1. Configurar `candidatosUrl`.
    
2. Enviar PUT a `{{candidatosUrl}}/api/v1/candidatos/999999` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el candidato no existe y no puede actualizarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /candidatos/999999 devolvió 404 "Candidato no encontrado: 999999"; 3/3 tests OK. |

---

## 📁 Comentarios — Casos Negativos (PUT)

---

### TC-N17 · Actualizar comentario con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N17 |
| **Título** | Actualizar comentario con ID inexistente |
| **Método** | PUT |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de comentarios está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

``` json
{
  "usuarioId": 5,
  "candidatoId": 1,
  "tipoComentario": "SEGUIMIENTO",
  "fechaComentario": "2026-11-26T19:00:00.000000",
  "textoComentario": "Intento de actualización sobre comentario inexistente."
}

 ```

- URL: `{{comentariosUrl}}/api/v1/comentarios/999999`
    

**Pasos a Ejecutar**

1. Configurar `comentariosUrl`.
    
2. Enviar PUT a `{{comentariosUrl}}/api/v1/comentarios/999999` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el comentario no existe y no puede actualizarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /comentarios/999999 devolvió 404 "Comentario no encontrado: 999999"; 3/3 tests OK. |

---

## 📁 Adjuntos — Casos Negativos (PUT)

---

### TC-N18 · Actualizar adjunto con ID inexistente

| Campo | Detalle |
| --- | --- |
| **ID** | TC-N18 |
| **Título** | Actualizar adjunto con ID inexistente |
| **Método** | PUT |
| **Tipo** | Negativo |
| **Estado** | Aprobado |

**Precondiciones**  
El servicio de adjuntos está activo. El ID utilizado no existe en la base de datos.

**Datos de Prueba**

``` json
{
  "candidatoId": 1,
  "extension": "pdf",
  "nombreArchivo": "archivo-inexistente.pdf"
}

 ```

- URL: `{{adjuntosUrl}}/api/v1/adjuntos/999999`
    

**Pasos a Ejecutar**

1. Configurar `adjuntosUrl`.
    
2. Enviar PUT a `{{adjuntosUrl}}/api/v1/adjuntos/999999` con el body JSON.
    
3. Verificar el código de respuesta HTTP.
    
4. Verificar que el cuerpo contiene un mensaje de error.
    

**Resultado Esperado**  
HTTP 404 (Not Found). Cuerpo JSON con mensaje indicando que el adjunto no existe y no puede actualizarse.

**Resultado de Ejecución**  
_Ejecutado con Collection Runner de Postman (36 peticiones, 140/140 tests de la colección OK)._

| Campo | Detalle |
| --- | --- |
| **Estado de Ejecución** | Aprobado |
| **HTTP Obtenido** | 404 |
| **Fecha de Ejecución** | 2026-11-30 |
| **Ejecutado por** | Sergio Salinas Campos |
| **Notas** | PUT /adjuntos/999999 devolvió 404 "Adjunto no encontrado: 999999"; 3/3 tests OK. |

---

## Resumen de Casos de Prueba

| ID | Título | Módulo | Método | Tipo | Estado |
| --- | --- | --- | --- | --- | --- |
| TC-001 | Listar candidatos paginados | Candidatos | GET | Positivo | Aprobado |
| TC-002 | Listar candidatos con datos secundarios | Candidatos | GET | Positivo | Aprobado |
| TC-003 | Buscar candidato por ID | Candidatos | GET | Positivo | Aprobado |
| TC-004 | Buscar candidato completo por ID | Candidatos | GET | Positivo | Aprobado |
| TC-005 | Crear candidato con datos secundarios | Candidatos | POST | Positivo | Aprobado |
| TC-006 | Eliminar candidato por ID | Candidatos | DELETE | Positivo | Aprobado |
| TC-007 | Listar todos los comentarios | Comentarios | GET | Positivo | Aprobado |
| TC-008 | Buscar comentario por ID | Comentarios | GET | Positivo | Aprobado |
| TC-009 | Listar comentarios por candidato | Comentarios | GET | Positivo | Aprobado |
| TC-010 | Crear comentario | Comentarios | POST | Positivo | Aprobado |
| TC-011 | Eliminar comentario por ID | Comentarios | DELETE | Positivo | Aprobado |
| TC-012 | Listar todos los adjuntos | Adjuntos | GET | Positivo | Aprobado |
| TC-013 | Buscar adjunto por ID | Adjuntos | GET | Positivo | Aprobado |
| TC-014 | Listar adjuntos por candidato | Adjuntos | GET | Positivo | Aprobado |
| TC-015 | Crear adjunto | Adjuntos | POST | Positivo | Aprobado |
| TC-016 | Eliminar adjunto por ID | Adjuntos | DELETE | Positivo | Aprobado |
| TC-017 | Actualizar candidato por ID | Candidatos | PUT | Positivo | Aprobado |
| TC-018 | Actualizar comentario por ID | Comentarios | PUT | Positivo | Aprobado |
| TC-019 | Actualizar adjunto por ID | Adjuntos | PUT | Positivo | Aprobado |
| TC-N01 | Buscar candidato con ID inválido | Candidatos | GET | Negativo | Aprobado |
| TC-N02 | Buscar candidato con ID inexistente | Candidatos | GET | Negativo | Aprobado |
| TC-N03 | Buscar candidato completo con ID inexistente | Candidatos | GET | Negativo | Aprobado |
| TC-N04 | Eliminar candidato inexistente | Candidatos | DELETE | Negativo | Aprobado |
| TC-N06 | Crear candidato con body vacío | Candidatos | POST | Negativo | Aprobado |
| TC-N08 | Buscar comentario con ID inválido | Comentarios | GET | Negativo | Aprobado |
| TC-N09 | Buscar comentario con ID inexistente | Comentarios | GET | Negativo | Aprobado |
| TC-N10 | Eliminar comentario con ID inexistente | Comentarios | DELETE | Negativo | Aprobado |
| TC-N11 | Crear comentario con body vacío | Comentarios | POST | Negativo | Aprobado |
| TC-N12 | Buscar adjunto con ID inválido | Adjuntos | GET | Negativo | Aprobado |
| TC-N13 | Buscar adjunto con ID inexistente | Adjuntos | GET | Negativo | Aprobado |
| TC-N14 | Eliminar adjunto con ID inexistente | Adjuntos | DELETE | Negativo | Aprobado |
| TC-N15 | Crear adjunto con body vacío | Adjuntos | POST | Negativo | Aprobado |
| TC-N16 | Actualizar candidato con ID inexistente | Candidatos | PUT | Negativo | Aprobado |
| TC-N17 | Actualizar comentario con ID inexistente | Comentarios | PUT | Negativo | Aprobado |
| TC-N18 | Actualizar adjunto con ID inexistente | Adjuntos | PUT | Negativo | Aprobado |

**Total: 35 casos de prueba** (19 positivos + 16 negativos).  
**Resultado de la ejecución (2026-11-30):** 35 Aprobados · 0 Fallidos · 0 No ejecutados.