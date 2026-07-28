# WORKBOOK 2: Importación y Exportación MySQL

**Materia:** INF-272 Taller de base de datos
**Docente:** M.Sc. Augusto Cesar Lunasco Cusi
**Grupo:** 2 - Central Obrera de Base de Datos (COB)

## Características del SGBD
* **Versión:** MySQL 8.0.x (incluida en XAMPP 8.x)
* **Sistema Operativo:** Windows 10/11 (también compatible con Linux y macOS)

---

## Importación

**Paso 1: Iniciar servicios**
Iniciar los servicios Apache y MySQL desde el panel de control XAMPP.
![Paso 1](wbs_public/wb2_img1.png)

**Paso 2: Acceder a phpMyAdmin**
Ingresar a la página `http://localhost/phpmyadmin/` con las credenciales por defecto y verificar que el servidor esté en ejecución.
*   **Usuario:** `root`
*   **Contraseña:** `(vacío)`

**Paso 3: Crear Base de Datos**
Ingresar a "Bases de datos", asignar un nombre para la Base de Datos (ej. `pruebawb2`) y seleccionar "Crear".
![Paso 3](wbs_public/wb2_img2.png)

**Paso 4: Verificar creación**
Verificamos que esté creada correctamente la base de datos revisando el panel lateral izquierdo.

**Paso 5: Importar archivo**
Una vez creada la base de datos, vamos a la pestaña **"IMPORTAR"** y seleccionamos nuestro archivo `.sql` haciendo clic en **"Seleccionar archivo"**.
![Paso 5](wbs_public/wb2_img3.png)

**Paso 6: Ejecutar Importación**
Nos dirigimos hasta el final de la página y presionamos el botón **"Importar"**.

**Paso 7: Confirmar Importación**
Verificamos que se haya importado correctamente comprobando que las tablas se muestren en la base de datos, indicando ¡IMPORTADO CORRECTAMENTE!
![Paso 7](wbs_public/wb2_img4.png)

---

## Exportación

**Paso 1: Configurar Exportación**
En la base de datos ir a la pestaña de **"EXPORTAR"** y seleccionar el método de exportación (de preferencia rápido) y formato (SQL).
![Paso 1](wbs_public/wb2_img5.png)

**Paso 2: Ejecutar Exportación**
Presionar el botón de **"Exportar"**. Se descargará automáticamente el archivo `.sql`.

**Paso 3: Verificar Exportación**
Verificar que se haya exportado correctamente comprobando el contenido del archivo descargado (ej. `pruebawb2.sql`). Al abrirlo en un editor de texto, se debe ver la estructura de la tabla (como `CREATE TABLE`) y el volcado de datos (como `INSERT INTO`), asegurando que dice ¡EXPORTADO CORRECTAMENTE!
![Paso 3](wbs_public/wb2_img6.png)