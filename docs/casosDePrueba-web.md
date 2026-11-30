# Casos de prueba web

## Alcance y resumen de ejecución

Este documento describe los escenarios E2E definidos para inicio de sesión y creación/validación de candidatos, adjuntos y comentarios. Los casos propuestos se documentan para su implementación y **no han sido ejecutados**.

---

## Inicio de sesión administrativo

### WEB-LOGIN-001 — Iniciar sesión con credenciales válidas

- **Precondiciones:** el usuario está en el formulario de inicio de sesión; `E2E_USERNAME` y `E2E_PASSWORD` contienen credenciales válidas.
- **Datos de prueba:** credenciales configuradas para la ejecución (no se exponen en este documento).
- **Gherkin:**

  ```gherkin
  Dado que el usuario está en el formulario de inicio de sesión
  Cuando ingresa las credenciales configuradas
  Y envía el formulario de inicio de sesión
  Entonces accede al panel administrativo
  ```

- **Resultado esperado:** se autentica al usuario y se muestra el panel administrativo.
- **Resultado observado:** **PENDIENTE**.

### WEB-LOGIN-002 — Iniciar sesión con credenciales vacías

- **Precondiciones:** el usuario está en el formulario de inicio de sesión.
- **Datos de prueba:** usuario y contraseña vacíos.
- **Gherkin:**

  ```gherkin
  Dado que el usuario está en el formulario de inicio de sesión
  Entonces el formulario de inicio de sesión permanece deshabilitado
  ```

- **Resultado esperado:** el formulario no permite enviar credenciales vacías.
- **Resultado observado:** **PENDIENTE**.

### WEB-LOGIN-003 — Iniciar sesión con una contraseña incorrecta

- **Precondiciones:** el usuario está en el formulario de inicio de sesión.
- **Datos de prueba:** usuario `admin`; contraseña `incorrecta`.
- **Gherkin:**

  ```gherkin
  Dado que el usuario está en el formulario de inicio de sesión
  Cuando ingresa usuario "admin" y contraseña "incorrecta"
  Y envía el formulario de inicio de sesión
  Entonces se muestra el error de credenciales incorrectas
  ```

- **Resultado esperado:** se rechaza el acceso y se muestra un error de credenciales incorrectas.
- **Resultado observado:** **PENDIENTE**.

### WEB-LOGIN-004 — Iniciar sesión con un usuario incorrecto

- **Precondiciones:** el usuario está en el formulario de inicio de sesión.
- **Datos de prueba:** usuario incorrecto; contraseña configurada para la ejecución.
- **Gherkin:**

  ```gherkin
  Dado que el usuario está en el formulario de inicio de sesión
  Cuando ingresa un usuario incorrecto y la contraseña configurada
  Y envía el formulario de inicio de sesión
  Entonces se muestra el error de credenciales incorrectas
  ```

- **Resultado esperado:** se rechaza el acceso y se muestra un error de credenciales incorrectas.
- **Resultado observado:** **PENDIENTE**.

---

## Administración de candidatos

### WEB-CAND-001 — Crear un candidato con todos sus datos

- **Precondiciones:** el administrador puede abrir el formulario de creación de candidato.
- **Datos de prueba:** nombre `Candidato E2E`; apellidos `Prueba automatizada`; email `e2e@example.com`; teléfono `+56912345678`; tipo de documento `DNI`; número de documento `123456-{unique}`; género `No especificado`; lugar de nacimiento `Santiago`; fecha de nacimiento `1990-01-15`; dirección `Calle de prueba 123`; código postal `8320000`; país `Chile`; localización `Santiago`; disponible desde `2027-01-01`; disponible hasta `2028-01-01`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de candidato
  Cuando completa los campos del candidato
    | Nombre                 | Candidato E2E             |
    | Apellidos              | Prueba automatizada       |
    | Email                  | e2e@example.com           |
    | Teléfono               | +56912345678              |
    | Tipo de documento      | DNI                       |
    | Número de documento    | 123456-{unique}           |
    | Género                 | No especificado           |
    | Lugar de nacimiento    | Santiago                  |
    | Fecha de nacimiento    | 1990-01-15                |
    | Dirección              | Calle de prueba 123       |
    | Código postal          | 8320000                   |
    | País                   | Chile                     |
    | Localización           | Santiago                  |
    | Disponible desde       | 2027-01-01                |
    | Disponible hasta       | 2028-01-01                |
  Y guarda el candidato
  Entonces el candidato se crea correctamente
  ```

- **Resultado esperado:** el candidato se crea correctamente y el formulario se cierra.
- **Resultado observado:** **PENDIENTE**.

### WEB-CAND-002 — Inscribir candidato sin un campo obligatorio

- **Precondiciones:** el administrador puede abrir el formulario de creación de candidato.
- **Datos de prueba:** nombre `Candidato incompleto`; apellidos `Prueba`; se omiten los demás campos obligatorios.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de candidato
  Cuando completa los campos del candidato
    | Nombre    | Candidato incompleto |
    | Apellidos | Prueba               |
  Y guarda el candidato
  Entonces el candidato se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el candidato y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### WEB-CAND-003 — Inscribir candidato con todos los campos vacíos

- **Precondiciones:** el administrador puede abrir el formulario de creación de candidato.
- **Datos de prueba:** todos los campos vacíos.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de candidato
  Cuando guarda el candidato
  Entonces el candidato se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el candidato y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### WEB-CAND-004 — Inscribir candidato con correo ya existente

- **Precondiciones:** el administrador puede abrir el formulario; ya existe un candidato con el correo indicado.
- **Datos de prueba:** nombre `Candidato duplicado`; apellidos `Prueba`; email `ana.perez@example.com`; número de documento `123456-{unique}`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de candidato
  Cuando completa los campos del candidato
    | Nombre              | Candidato duplicado      |
    | Apellidos           | Prueba                   |
    | Email               | ana.perez@example.com    |
    | Número de documento | 12456-{unique}              |
  Y guarda el candidato
  Entonces el candidato se rechaza con el mensaje "Ya existe un candidato con el email"
  ```

- **Resultado esperado:** se rechaza el candidato y se informa que el correo ya existe.
- **Resultado observado:** **PENDIENTE**.

### WEB-CAND-005 — Inscribir candidato con número de documento existente

- **Precondiciones:** el administrador puede abrir el formulario; ya existe un candidato con el número de documento indicado.
- **Datos de prueba:** nombre `Candidato duplicado`; apellidos `Prueba`; email `e2e-{unique}@example.com`; número de documento `11111111-1`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de candidato
  Cuando completa los campos del candidato
    | Nombre              | Candidato duplicado       |
    | Apellidos           | Prueba                    |
    | Email               | e2e-{unique}@example.com  |
    | Número de documento | 11111111-1                |
  Y guarda el candidato
  Entonces el candidato se rechaza con el mensaje "Ya existe un candidato con el número de documento"
  ```

- **Resultado esperado:** se rechaza el candidato y se informa que el número de documento ya existe.
- **Resultado observado:** **PENDIENTE**.

### Casos propuestos de edición y eliminación

### WEB-CAND-006 — Editar un candidato existente

- **Precondiciones:** el administrador inició sesión y existe un candidato de prueba identificable por un email único.
- **Datos de prueba:** cambiar el email por `actualizado-{unique}@example.com` y el teléfono por `+56911112222`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de candidatos
  Y existe un candidato de prueba identificado por un email único
  Cuando selecciona editar ese candidato
  Y cambia el email a "actualizado-{unique}@example.com" y el teléfono a "+56911112222"
  Y guarda los cambios
  Entonces se muestran los datos actualizados del candidato
  ```

- **Resultado esperado:** los cambios se guardan y la lista o vista del candidato muestra el nuevo email y teléfono.
- **Resultado observado:** **PENDIENTE** (

### WEB-CAND-007 — Eliminar un candidato existente

- **Precondiciones:** el administrador inició sesión y existe un candidato de prueba creado para esta prueba, identificable por un email único.
- **Datos de prueba:** email único del candidato que se eliminará.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de candidatos
  Y existe un candidato de prueba identificado por un email único
  Cuando selecciona eliminar ese candidato
  Y confirma la eliminación
  Entonces el candidato deja de aparecer en la lista
  ```

- **Resultado esperado:** se elimina el candidato seleccionado y ya no aparece en la lista.
- **Resultado observado:** **PENDIENTE** 

---

## Administración de adjuntos

### WEB-ADJ-001 — Crear un adjunto con todos sus datos

- **Precondiciones:** el administrador puede abrir el formulario de creación de adjunto y existe el candidato con ID `1`.
- **Datos de prueba:** ID del candidato `1`; extensión `pdf`; nombre de archivo `e2e-{unique}.pdf`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de adjunto
  Cuando completa los campos del adjunto
    | ID del candidato   | 1                |
    | Extensión          | pdf              |
    | Nombre del archivo | e2e-{unique}.pdf |
  Y guarda el adjunto
  Entonces el adjunto se crea correctamente
  ```

- **Resultado esperado:** el adjunto se crea correctamente.
- **Resultado observado:** **PENDIENTE**.

### WEB-ADJ-002 — Crear adjunto sin un campo obligatorio

- **Precondiciones:** el administrador puede abrir el formulario de creación de adjunto.
- **Datos de prueba:** ID del candidato `1`; extensión `pdf`; se omite el nombre del archivo.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de adjunto
  Cuando completa los campos del adjunto
    | ID del candidato | 1   |
    | Extensión        | pdf |
  Y guarda el adjunto
  Entonces el adjunto se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el adjunto y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### WEB-ADJ-003 — Crear adjunto con todos los campos vacíos

- **Precondiciones:** el administrador puede abrir el formulario de creación de adjunto.
- **Datos de prueba:** todos los campos vacíos.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de adjunto
  Cuando guarda el adjunto
  Entonces el adjunto se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el adjunto y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### Casos propuestos de edición y eliminación

### WEB-ADJ-004 — Editar un adjunto existente

- **Precondiciones:** el administrador inició sesión y existe un adjunto de prueba identificable por un nombre de archivo único.
- **Datos de prueba:** candidato ID `1`; extensión `pdf`; cambiar el nombre a `actualizado-{unique}.pdf`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de adjuntos
  Y existe un adjunto de prueba identificado por un nombre de archivo único
  Cuando selecciona editar ese adjunto
  Y cambia el nombre del archivo a "actualizado-{unique}.pdf"
  Y guarda los cambios
  Entonces se muestran los datos actualizados del adjunto
  ```

- **Resultado esperado:** el nombre actualizado se guarda y se muestra en la lista o vista del adjunto.
- **Resultado observado:** **PENDIENTE**.

### WEB-ADJ-005 — Eliminar un adjunto existente

- **Precondiciones:** el administrador inició sesión y existe un adjunto de prueba creado para esta prueba, identificable por un nombre de archivo único.
- **Datos de prueba:** nombre único del archivo adjunto que se eliminará.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de adjuntos
  Y existe un adjunto de prueba identificado por un nombre de archivo único
  Cuando selecciona eliminar ese adjunto
  Y confirma la eliminación
  Entonces el adjunto deja de aparecer en la lista
  ```

- **Resultado esperado:** se elimina el adjunto seleccionado y ya no aparece en la lista.
- **Resultado observado:** **PENDIENTE**.

---

## Administración de comentarios

### WEB-COM-001 — Crear un comentario con todos sus datos

- **Precondiciones:** el administrador puede abrir el formulario de creación de comentario; existen el candidato y el usuario con ID `1`.
- **Datos de prueba:** ID del candidato `1`; ID del usuario `1`; tipo de comentario `E2E-{unique}`; comentario `Comentario de prueba E2E`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de comentario
  Cuando completa los campos del comentario
    | ID del candidato   | 1                       |
    | ID del usuario     | 1                       |
    | Tipo de comentario | E2E-{unique}            |
    | Comentario         | Comentario de prueba E2E |
  Y guarda el comentario
  Entonces el comentario se crea correctamente
  ```

- **Resultado esperado:** el comentario se crea correctamente.
- **Resultado observado:** **PENDIENTE**.

### WEB-COM-002 — Crear comentario sin un campo obligatorio

- **Precondiciones:** el administrador puede abrir el formulario de creación de comentario.
- **Datos de prueba:** ID del candidato `1`; ID del usuario `1`; tipo de comentario `ENTREVISTA`; se omite el texto del comentario.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de comentario
  Cuando completa los campos del comentario
    | ID del candidato   | 1          |
    | ID del usuario     | 1          |
    | Tipo de comentario | ENTREVISTA |
  Y guarda el comentario
  Entonces el comentario se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el comentario y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### Casos propuestos de edición y eliminación

### WEB-COM-003 — Crear comentario con todos los campos vacíos

- **Precondiciones:** el administrador puede abrir el formulario de creación de comentario.
- **Datos de prueba:** todos los campos vacíos.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre el formulario de creación de comentario
  Cuando guarda el comentario
  Entonces el comentario se rechaza con el mensaje "obligatorios"
  ```

- **Resultado esperado:** se rechaza el comentario y se informa que faltan campos obligatorios.
- **Resultado observado:** **PENDIENTE**.

### WEB-COM-004 — Editar un comentario existente

- **Precondiciones:** el administrador inició sesión y existe un comentario de prueba identificable por su texto único.
- **Datos de prueba:** candidato ID `1`; usuario ID `1`; tipo `ENTREVISTA`; cambiar el comentario a `Comentario actualizado {unique}`.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de comentarios
  Y existe un comentario de prueba identificado por un texto único
  Cuando selecciona editar ese comentario
  Y cambia el texto a "Comentario actualizado {unique}"
  Y guarda los cambios
  Entonces se muestra el texto actualizado del comentario
  ```

- **Resultado esperado:** el nuevo texto se guarda y se muestra en la lista o vista del comentario.
- **Resultado observado:** **PENDIENTE**.

### WEB-COM-005 — Eliminar un comentario existente

- **Precondiciones:** el administrador inició sesión y existe un comentario de prueba creado para esta prueba, identificable por su texto único.
- **Datos de prueba:** texto único del comentario que se eliminará.
- **Gherkin:**

  ```gherkin
  Dado que el administrador abre la lista de comentarios
  Y existe un comentario de prueba identificado por un texto único
  Cuando selecciona eliminar ese comentario
  Y confirma la eliminación
  Entonces el comentario deja de aparecer en la lista
  ```

- **Resultado esperado:** se elimina el comentario seleccionado y ya no aparece en la lista.
- **Resultado observado:** **PENDIENTE**.


