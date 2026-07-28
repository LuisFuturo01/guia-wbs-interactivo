# WORKBOOK 3: DDL y DML MySQL

**Materia:** INF-272 Taller de base de datos
**Docente:** M.Sc. Augusto Cesar Lunasco Cusi
**Grupo:** 2 - Central Obrera de Base de Datos (COB)

## Características del SGBD
* **Versión:** MySQL 8.0.x (incluida en XAMPP 8.x)
* **Sistema Operativo:** Windows 10/11 (también compatible con Linux y macOS)

---

## I. Forma de ingresar en el SGBD

**Paso 1:** Abrimos XAMPP, luego habilitamos Apache y MySQL haciendo clic en "Start".
**Paso 2:** Verificamos que los módulos estén en verde y los puertos asignados (ej. 3306 para MySQL).
**Paso 3:** Ingresamos a la URL local que nos brinda XAMPP: `http://localhost/phpmyadmin/`.
**Paso 4:** Ingresamos con las credenciales por defecto:
*   **Usuario:** `root`
*   **Contraseña:** `(vacío)`
**Paso 5:** Nos dirigimos a la pestaña **"Bases de datos"**.
**Paso 6:** Ingresamos el nombre de la base de datos (ej. `prueba_wb3_crear`), seleccionamos la intercalación `utf8mb4_general_ci` y la creamos.
**Paso 7:** Una vez creada, seleccionamos la base de datos y nos dirigimos a la pestaña **"SQL"**.
**Paso 8:** Identificamos el **Espacio de trabajo SQL**, que consta del Área de Consultas (donde se escribe el código), el Botón de Ejecutar Consulta (Continuar) y el Área de Resultado de la Consulta.

---

## II. DDL - Data Definition Language

**Definición:**
Se utilizan para crear, definir, modificar y eliminar la estructura de los objetos de una base de datos, como tablas, índices, vistas, secuencias y otros. Entre las principales sentencias DDL se encuentran `CREATE`, `ALTER`, `DROP` y `TRUNCATE`.

### Sintaxis CREATE (Crea bases de datos, tablas, vistas, etc.)

| N° | Forma de CREATE | Sintaxis |
| :--- | :--- | :--- |
| 1 | Crear una tabla simple | `CREATE TABLE nombre_tabla (columna1 tipo, columna2 tipo, ...);` |
| 2 | Crear una tabla con restricciones | `CREATE TABLE nombre_tabla (col1 INT PRIMARY KEY, col2 VARCHAR(100) NOT NULL, col3 VARCHAR(100) UNIQUE);` |
| 3 | Crear una tabla con clave foránea | `CREATE TABLE nombre_tabla (col1 INT, col2 INT, CONSTRAINT fk_nombre FOREIGN KEY (col2) REFERENCES otra_tabla(colX));` |
| 4 | Crear una tabla basada en otra tabla | `CREATE TABLE nueva_tabla SELECT * FROM tabla_existente WHERE condicion;` |
| 5 | Crear una vista | `CREATE VIEW nombre_vista AS SELECT col1, col2 FROM tabla WHERE condicion;` |
| 6 | Crear un índice simple | `CREATE INDEX nombre_indice ON tabla (columna);` |
| 7 | Crear un índice compuesto | `CREATE INDEX nombre_indice ON tabla (col1, col2);` |
| 8 | Crear un sinónimo | NO ESTÁ SOPORTADO. Opción equivalente: `CREATE VIEW alias_tabla AS SELECT * FROM tabla_original;` |
| 9 | Crear una secuencia | NO ESTÁ SOPORTADO. Opción equivalente: `CREATE SEQUENCE secuencia_id START WITH 1 INCREMENT BY 1; SELECT NEXT VALUE FOR secuencia_id;` |
| 10 | Crear un procedimiento almacenado | `CREATE PROCEDURE nombre_proc() BEGIN --cuerpo; END;` |
| 11 | Crear una función | `CREATE FUNCTION nombre_func() RETURNS tipo DETERMINISTIC BEGIN RETURN valor; END;` |
| 12 | Crear un disparador (trigger) | `CREATE TRIGGER nombre_trigger BEFORE INSERT ON tabla FOR EACH ROW BEGIN --acciones; END;` |
| 13 | Crear un paquete | NO ESTÁ SOPORTADO. |
| 14 | Crear un tipo de dato objeto | NO ESTÁ SOPORTADO. Opción equivalente: `CREATE TABLE clientes (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100), direccion JSON); SELECT nombre, direccion->>'$.ciudad' AS ciudad FROM clientes;` |
| 15 | Crear una tabla temporal | `CREATE TEMPORARY TABLE nombre_tabla (col1 INT, col2 VARCHAR(50));` |
| 16 | Crear una tabla externa | `CREATE TABLE nombre_ext (col1 VARCHAR(50)) ENGINE = CSV;` |
| 17 | Crear una tabla particionada (simple) | `CREATE TABLE nombre_tabla (col1 INT) PARTITION BY RANGE (col1) (PARTITION P0 VALUES LESS THAN (100));` |
| 18 | Crear un rol | `CREATE ROLE 'nombre_rol';` |
| 19 | Crear un usuario | `CREATE USER 'nombre'@'localhost' IDENTIFIED BY 'contraseña';` |

### Sintaxis ALTER (Modifica la estructura de una tabla existente)

| N° | Forma de ALTER | Sintaxis |
| :--- | :--- | :--- |
| 1 | Agregar una columna | `ALTER TABLE tabla ADD columna tipo;` |
| 2 | Agregar varias columnas | `ALTER TABLE tabla ADD col1 tipo, ADD col2 tipo;` |
| 3 | Modificar el tipo de dato de una columna | `ALTER TABLE tabla MODIFY columna nuevo_tipo;` |
| 4 | Modificar restricciones de una columna | `ALTER TABLE tabla MODIFY columna tipo NOT NULL;` |
| 5 | Renombrar una columna | MySQL 8.0+: `ALTER TABLE tabla RENAME COLUMN antigua_col TO nueva_col;` <br> Versiones ant.: `ALTER TABLE tabla CHANGE antigua_col nueva_col nuevo_tipo;` |
| 6 | Renombrar una tabla | `ALTER TABLE nombre_actual RENAME TO nuevo_nombre;` |
| 7 | Eliminar una columna | `ALTER TABLE tabla DROP COLUMN columna;` |
| 8 | Eliminar varias columnas | `ALTER TABLE tabla DROP col1, DROP col2;` |
| 9 | Agregar una clave primaria | `ALTER TABLE tabla ADD CONSTRAINT nombre_pk PRIMARY KEY (columna);` |
| 10 | Agregar una clave foránea | `ALTER TABLE tabla ADD CONSTRAINT nombre_fk FOREIGN KEY (columna) REFERENCES otra_tabla (col_ref);` |
| 11 | Agregar una restricción UNIQUE | `ALTER TABLE tabla ADD CONSTRAINT nombre_unique UNIQUE (columna);` |
| 12 | Eliminar una restricción | `ALTER TABLE tabla DROP FOREIGN KEY nombre_restriccion;` <br> `ALTER TABLE tabla DROP INDEX nombre_unique;` |
| 13 | Habilitar una restricción | NO ESTÁ SOPORTADO. Opción equiv.: `SET FOREIGN_KEY_CHECKS = 1;` |
| 14 | Deshabilitar una restricción | NO ESTÁ SOPORTADO. Opción equiv.: `SET FOREIGN_KEY_CHECKS = 0;` |
| 15 | Habilitar una clave foránea con CASCADE | `ALTER TABLE tabla_hija ADD CONSTRAINT fk_ejemplo FOREIGN KEY (col_id) REFERENCES tabla_padre (id) ON DELETE CASCADE ON UPDATE CASCADE;` |
| 16 | Agregar un índice | `CREATE INDEX nombre_indice ON tabla (columna);` |
| 17 | Agregar un comentario a una columna | `ALTER TABLE tabla MODIFY columna tipo COMMENT 'Texto';` |
| 18 | Agregar un comentario a una tabla | `ALTER TABLE tabla COMMENT = 'Texto';` |
| 19 | Cambiar el almacenamiento de una tabla | `ALTER TABLE tabla TABLESPACE nombre_espacio;` |
| 20 | Alterar una secuencia | NO ESTÁ SOPORTADO. Opción equiv: `ALTER TABLE tabla AUTO_INCREMENT = valor;` |

### Sintaxis DROP (Elimina tablas, bases de datos o vistas)

| N° | Forma de DROP | Sintaxis |
| :--- | :--- | :--- |
| 1 | Eliminar una tabla | `DROP TABLE nombre_tabla;` |
| 2 | Eliminar tabla con sus dependencias | `SET FOREIGN_KEY_CHECKS = 0; DROP TABLE nombre_tabla; SET FOREIGN_KEY_CHECKS = 1;` |
| 3 | Eliminar una vista | `DROP VIEW nombre_vista;` |
| 4 | Eliminar un índice | `DROP INDEX nombre_indice ON nombre_tabla;` |
| 5 | Eliminar un sinónimo | NO ESTÁ SOPORTADO. Opción equiv: `DROP VIEW nombre_del_alias;` |
| 6 | Eliminar una secuencia | NO ESTÁ SOPORTADO. Opción equiv: `ALTER TABLE tabla MODIFY columna_id INT;` |
| 7 | Eliminar un procedimiento almacenado | `DROP PROCEDURE nombre_procedimiento;` |
| 8 | Eliminar una función | `DROP FUNCTION nombre_funcion;` |
| 9 | Eliminar un trigger (disparador) | `DROP TRIGGER nombre_trigger;` |
| 10 | Eliminar un paquete | NO ESTÁ SOPORTADO. Opción equiv: `DROP PROCEDURE ...; DROP FUNCTION ...;` |
| 11 | Eliminar un tipo de objeto | NO ESTÁ SOPORTADO. Opción equiv: `ALTER TABLE tabla DROP COLUMN columna_json;` |
| 12 | Eliminar un usuario (sin objetos) | `DROP USER nombre_usuario;` |
| 13 | Eliminar un usuario y todos sus objetos | NO ESTÁ SOPORTADO. Opción equiv: `DROP DATABASE nombre_base_datos;` |
| 14 | Eliminar una columna de una tabla | `ALTER TABLE nombre_tabla DROP COLUMN nombre_columna;` |
| 15 | Eliminar múltiples columnas | `ALTER TABLE nombre_tabla DROP col1, DROP col2;` |
| 16 | Eliminar una restricción | `ALTER TABLE nombre_tabla DROP FOREIGN KEY nombre_restriccion;` |
| 17 | Eliminar un rol | `DROP ROLE nombre_rol;` |
| 18 | Eliminar una base de datos | `DROP DATABASE nombre_base_datos;` |
| 19 | Eliminar una tabla externa | `DROP TABLE nombre_tabla;` |
| 20 | Eliminar una tabla temporal | `DROP TEMPORARY TABLE nombre_temporal;` |

### Sintaxis TRUNCATE (Elimina todos los registros sin eliminar la tabla)

| N° | Forma de TRUNCATE | Sintaxis |
| :--- | :--- | :--- |
| 1 | Truncar (vaciar) una tabla | `TRUNCATE TABLE nombre_tabla;` |
| 2 | Truncar tabla con liberación de espacio | NO ESTÁ SOPORTADO |
| 3 | Truncar tabla sin liberar espacio | NO ESTÁ SOPORTADO |
| 4 | Truncar tabla con cascada (FK) | NO ESTÁ SOPORTADO. Opción equiv: `SET FOREIGN_KEY_CHECKS = 0; TRUNCATE TABLE tabla_padre; SET FOREIGN_KEY_CHECKS = 1;` |
| 5 | Truncar una partición | `ALTER TABLE nombre_tabla TRUNCATE PARTITION nombre_particion;` |
| 6 | Truncar una tabla temporal | `TRUNCATE TABLE nombre_temporal;` |

### Constraints (Restricciones)
Un constraint es una restricción que se aplica a una tabla o columna para asegurar que los datos almacenados cumplan ciertas reglas, garantizando la integridad de la información.

*   `PRIMARY KEY`: Identifica de forma única cada fila (no NULL, único). Ej: `CONSTRAINT pk_medico PRIMARY KEY (id_Medico)`
*   `FOREIGN KEY`: Asegura coincidencia de valores en otra tabla. Ej: `CONSTRAINT fk_internado_hospital FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital)`
*   `UNIQUE`: Valores únicos en columna (puede ser NULL). Ej: `CONSTRAINT uq_medico_ci UNIQUE (ci)`
*   `NOT NULL`: No permite valores nulos. Ej: `nombre VARCHAR(100) NOT NULL`
*   `CHECK`: Cumplir condición lógica. Ej: `CONSTRAINT chk_especialidad CHECK (especialidad IN ('General', 'Pediatría'))`
*   `DEFAULT`: Valor por defecto. Ej: `fecha DATE DEFAULT (CURRENT_DATE)`

---

## III. Parte Práctica - Creación (DDL)

### Diagrama Entidad-Relación
![Modelo DDL](wbs_public/wb3_img1.png)

### Ejemplo de Creación de las Tablas

```sql
CREATE TABLE HOSPITAL (
    id_Hospital INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255)
);

CREATE TABLE TELEFONO_HOSPITAL (
    id_Hospital INT,
    id_telefono INT,
    telefono VARCHAR(20),
    PRIMARY KEY (id_Hospital, id_telefono),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital)
);

CREATE TABLE MEDICO (
    id_medico INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE,
    especialidad VARCHAR(100)
);

CREATE TABLE TRABAJA (
    id_Hospital INT,
    id_medico INT,
    PRIMARY KEY (id_Hospital, id_medico),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital),
    FOREIGN KEY (id_medico) REFERENCES MEDICO(id_medico)
);

CREATE TABLE PACIENTE (
    id_paciente INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE
);

CREATE TABLE ATIENDE (
    id_paciente INT,
    id_medico INT,
    fecha DATE,
    PRIMARY KEY (id_paciente, id_medico, fecha),
    FOREIGN KEY (id_paciente) REFERENCES PACIENTE(id_paciente),
    FOREIGN KEY (id_medico) REFERENCES MEDICO(id_medico)
);

CREATE TABLE INTERNADO (
    id_Hospital INT,
    id_paciente INT,
    fecha DATE,
    PRIMARY KEY (id_Hospital, id_paciente, fecha),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital),
    FOREIGN KEY (id_paciente) REFERENCES PACIENTE(id_paciente)
);
```

---

## IV. DML - Data Manipulation Language

**Definición:**
Permite manipular los datos dentro de las tablas. Estas sentencias son `INSERT`, `DELETE` y `UPDATE`.

### Sintaxis INSERT (Agrega nuevas filas a una tabla)

| N° | Forma de INSERT | Sintaxis |
| :--- | :--- | :--- |
| 1 | INSERT con valores explícitos en todas las columnas | `INSERT INTO tabla VALUES (valor1, valor2, ...);` |
| 2 | INSERT especificando columnas | `INSERT INTO tabla (col1, col2, ...) VALUES (valor1, valor2, ...);` |
| 3 | INSERT usando subconsulta | `INSERT INTO tabla (col1, col2) SELECT colA, colB FROM otra_tabla WHERE condición;` |
| 4 | INSERT con DEFAULT | `INSERT INTO tabla (col1, col2) VALUES (valor1, DEFAULT);` |
| 5 | INSERT con NULL explícito | `INSERT INTO tabla (col1, col2) VALUES (NULL, valor2);` |
| 6 | INSERT ALL (múltiples registros) | `INSERT INTO tabla1 (col1, col2) VALUES (v1, v2), (v3, v4);` |
| 7 | INSERT FIRST (condicional múltiple) | MySQL no tiene sintaxis directa. Se simula con consultas individuales: `INSERT INTO tabla1 (col1) SELECT v1 FROM DUAL WHERE condición1;` |
| 8 | INSERT desde DUAL (constante) | `INSERT INTO tabla (col1) SELECT 'valor' FROM DUAL;` |

### Sintaxis DELETE (Elimina filas específicas)

| N° | Forma de DELETE | Sintaxis |
| :--- | :--- | :--- |
| 1 | DELETE de todos los registros | `DELETE FROM tabla;` |
| 2 | DELETE con condición simple | `DELETE FROM tabla WHERE condición;` |
| 3 | DELETE con condición compuesta | `DELETE FROM tabla WHERE col1 = valor1 AND col2 = valor2;` |
| 4 | DELETE con subconsulta | `DELETE FROM tabla WHERE col1 IN (SELECT colX FROM otra_tabla WHERE condición);` |
| 5 | DELETE con EXISTS | `DELETE FROM tabla WHERE EXISTS (SELECT 1 FROM otra_tabla WHERE condición);` |
| 6 | DELETE con alias | `DELETE t FROM tabla t WHERE t.col = valor;` |
| 7 | DELETE con ROWNUM (límite) | `DELETE FROM tabla WHERE condición LIMIT n;` |
| 8 | DELETE con RETURNING | MySQL no soporta. Hacer SELECT previo en transacción. |
| 9 | DELETE en cascada | Se activa automáticamente si se definió `ON DELETE CASCADE` en la Foreign Key. |
| 10 | DELETE con JOIN | `DELETE t1 FROM tabla t1 JOIN otra_tabla t2 ON t1.col = t2.col WHERE condición;` |

### Sintaxis UPDATE (Modifica datos existentes)

| N° | Forma de UPDATE | Sintaxis |
| :--- | :--- | :--- |
| 1 | UPDATE de columna (valor fijo) | `UPDATE tabla SET columna = valor;` |
| 2 | UPDATE con condición WHERE | `UPDATE tabla SET columna = valor WHERE condición;` |
| 3 | UPDATE de múltiples columnas | `UPDATE tabla SET col1 = valor1, col2 = valor2 WHERE condición;` |
| 4 | UPDATE con subconsulta (SET) | `UPDATE tabla SET col1 = (SELECT colX FROM otra_tabla WHERE condición) WHERE condición;` |
| 5 | UPDATE con subconsulta (WHERE) | `UPDATE tabla SET col1 = valor WHERE col2 IN (SELECT colY FROM otra_tabla WHERE condición);` |
| 6 | UPDATE con CASE (SET) | `UPDATE tabla SET col1 = CASE WHEN cond1 THEN val1 ELSE val_def END WHERE condición;` |
| 7 | UPDATE con alias de tabla (JOIN) | `UPDATE tabla1 t1 JOIN tabla2 t2 ON t1.id = t2.id SET t1.col1 = valor1 WHERE condición;` |
| 8 | UPDATE con cálculo aritmético | `UPDATE tabla SET col1 = col1 + 1 WHERE condición;` |
| 9 | UPDATE con NULL explícito | `UPDATE tabla SET col1 = NULL WHERE condición;` |
| 10 | UPDATE con RETURNING | MySQL no soporta. Simular con `START TRANSACTION; SELECT... UPDATE... COMMIT;` |

---

## V. Parte Aplicativa - Inserción (DML)

```sql
INSERT INTO HOSPITAL (id_Hospital, nombre, direccion) VALUES
(1, 'Hospital Obrero', 'La Paz'),
(2, 'Hospital del Sur', 'Cochabamba'),
(3, 'Hospital del Norte', 'Santa Cruz'),
(4, 'Hospital Municipal', 'Oruro'),
(5, 'Hospital Universitario', 'La Paz'),
(6, 'Hospital del Niño', 'La Paz'),
(7, 'Hospital San Juan de Dios', 'Sucre'),
(8, 'Hospital Materno Infantil', 'Cochabamba'),
(9, 'Hospital Boliviano Holandés', 'El Alto'),
(10, 'Hospital Arco Iris', 'La Paz'),
(11, 'Hospital Japonés', 'Santa Cruz'),
(12, 'Hospital Daniel Bracamonte', 'Potosí'),
(13, 'Hospital Virgen de Chaguaya', 'Tarija'),
(14, 'Hospital San Pedro Claver', 'Trinidad'),
(15, 'Hospital Roberto Galindo', 'Cobija'),
(16, 'Hospital Corazón de Jesús', 'La Paz'),
(17, 'Hospital Regional Warnes', 'Santa Cruz'),
(18, 'Hospital General Quillacollo', 'Cochabamba'),
(19, 'Hospital San Vicente', 'Oruro'),
(20, 'Hospital Cristo Redentor', 'El Alto');

INSERT INTO TELEFONO_HOSPITAL (id_Hospital, id_telefono, telefono) VALUES
(1,1,'2211001'), (2,1,'4411002'), (3,1,'3311003'), (4,1,'5211004'),
(5,1,'2211005'), (6,1,'2211006'), (7,1,'6411007'), (8,1,'4411008'),
(9,1,'2811009'), (10,1,'2211010'), (11,1,'3311011'), (12,1,'6211012'),
(13,1,'6611013'), (14,1,'4611014'), (15,1,'8411015'), (16,1,'2211016'),
(17,1,'3311017'), (18,1,'4411018'), (19,1,'5211019'), (20,1,'2811020');
```

---

## VI. Prácticas y Soluciones

### Práctica DDL

| N° | Enunciado DDL | Sentencia SQL |
| :--- | :--- | :--- |
| 1 | Agregar la columna email de tipo VARCHAR(100) a la tabla PACIENTE. | `ALTER TABLE PACIENTE ADD email VARCHAR(100);` |
| 2 | Cambiar el tipo de dato de la columna direccion en HOSPITAL a 300 caracteres. | `ALTER TABLE HOSPITAL MODIFY direccion VARCHAR(300);` |
| 3 | Renombrar la columna ci de la tabla MEDICO por documento_identidad. | `ALTER TABLE MEDICO RENAME COLUMN ci TO documento_identidad;` |
| 4 | Agregar un valor por defecto 'Medicina General' a la especialidad en MEDICO. | `ALTER TABLE MEDICO ALTER especialidad SET DEFAULT 'Medicina General';` |
| 5 | Eliminar la columna telefono de la tabla PACIENTE. | `ALTER TABLE PACIENTE DROP COLUMN telefono;` |
| 6 | Crear una tabla SALA con id_sala (entero, PK), id_Hospital (entero) y capacidad (entero). | `CREATE TABLE SALA (id_sala INT PRIMARY KEY, id_Hospital INT, capacidad INT);` |
| 7 | Agregar una llave foránea a SALA que referencie a HOSPITAL. | `ALTER TABLE SALA ADD CONSTRAINT fk_sala_hospital FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital);` |
| 8 | Eliminar la restricción UNIQUE de la columna ci en PACIENTE. | `ALTER TABLE PACIENTE DROP INDEX ci;` |
| 9 | Agregar la columna fecha_nacimiento de tipo DATE a PACIENTE. | `ALTER TABLE PACIENTE ADD fecha_nacimiento DATE;` |
| 10 | Cambiar el nombre de TELEFONO_HOSPITAL a CONTACTO_HOSPITAL. | `RENAME TABLE TELEFONO_HOSPITAL TO CONTACTO_HOSPITAL;` |
| 11 | Eliminar la tabla CONTACTO_HOSPITAL. | `DROP TABLE CONTACTO_HOSPITAL;` |
| 12 | Vaciar registros de INTERNADO sin borrar tabla. | `TRUNCATE TABLE INTERNADO;` |
| 13 | Crear REGISTRO_MEDICO con id_registro y detalle, sin PK. | `CREATE TABLE REGISTRO_MEDICO (id_registro INT, detalle TEXT);` |
| 14 | Agregar la llave primaria a id_registro de REGISTRO_MEDICO. | `ALTER TABLE REGISTRO_MEDICO ADD PRIMARY KEY (id_registro);` |
| 15 | Agregar columna estado (VARCHAR 20, NOT NULL) a INTERNADO. | `ALTER TABLE INTERNADO ADD estado VARCHAR(20) NOT NULL;` |
| 16 | Modificar columna nombre de MEDICO para aceptar 150 caracteres y NOT NULL. | `ALTER TABLE MEDICO MODIFY nombre VARCHAR(150) NOT NULL;` |
| 17 | Agregar restricción UNIQUE a nombre de HOSPITAL. | `ALTER TABLE HOSPITAL ADD UNIQUE (nombre);` |
| 18 | Cambiar el nombre de la tabla TRABAJA por ASIGNACION_MEDICA. | `RENAME TABLE TRABAJA TO ASIGNACION_MEDICA;` |
| 19 | Agregar la columna salario (DECIMAL 10,2) a MEDICO. | `ALTER TABLE MEDICO ADD salario DECIMAL(10,2);` |
| 20 | Eliminar completamente la tabla REGISTRO_MEDICO. | `DROP TABLE REGISTRO_MEDICO;` |

### Práctica DML

| N° | Enunciado DML | Sentencia SQL |
| :--- | :--- | :--- |
| 1 | Insertar un nuevo hospital con ID 21 y nombre "Hospital San Gabriel". | `INSERT INTO HOSPITAL VALUES (21, 'Hospital San Gabriel', 'La Paz', '2211000');` |
| 2 | Insertar médico ID 21 "Luis Ríos", Cardiología. | `INSERT INTO MEDICO VALUES (21, 'Luis Ríos', 'Av. Busch', '71234567', 'Cardiología');` |
| 3 | Insertar nuevo paciente con ID 21 llamado "Ana Flores". | `INSERT INTO PACIENTE VALUES (21, 'Ana Flores', 'Zona Sur', '76543210', '12345678');` |
| 4 | Registrar que el médico 5 trabaja en el hospital 2. | `INSERT INTO ASIGNACION_MEDICA VALUES (5,2);` |
| 5 | Registrar que el paciente 8 fue internado en hospital 3 en 2026-07-20. | `INSERT INTO INTERNADO VALUES (8,3,'2026-07-20');` |
| 6 | Actualizar el nombre del paciente 3 a "Pedro S. Suárez". | `UPDATE PACIENTE SET nombre='Pedro S. Suárez' WHERE id_Paciente = 3;` |
| 7 | Eliminar al médico con ID 20. | `DELETE FROM MEDICO WHERE id_Medico = 20;` |
| 8 | Mostrar todos los médicos que trabajan en el hospital 1. | `SELECT M.* FROM MEDICO M JOIN ASIGNACION_MEDICA T ON M.id_Medico = T.id_medico WHERE T.id_Hospital = 1;` |
| 9 | Mostrar todos los pacientes internados en el hospital 2. | `SELECT P.* FROM PACIENTE P JOIN INTERNADO I ON P.id_Paciente = I.id_paciente WHERE I.id_Hospital = 2;` |
| 10 | Contar cuántos médicos trabajan en cada hospital. | `SELECT id_Hospital, COUNT(*) AS cantidad_medicos FROM ASIGNACION_MEDICA GROUP BY id_Hospital;` |
| 11 | Listar todos los médicos cuya especialidad sea Cardiología. | `SELECT * FROM MEDICO WHERE especialidad='Cardiología';` |
| 12 | Mostrar todas las atenciones realizadas después del 2026-01-01. | `SELECT * FROM ATIENDE WHERE fecha>'2026-01-01';` |
| 13 | Eliminar las atenciones realizadas antes del 2025-01-01. | `DELETE FROM ATIENDE WHERE fecha<'2025-01-01';` |
| 14 | Registrar atención entre médico 2 y paciente 7 con fecha actual. | `INSERT INTO ATIENDE VALUES (7,2,CURDATE());` |
| 15 | Actualizar la dirección del paciente 7 a "Av. Montes". | `UPDATE PACIENTE SET direccion = 'Av. Montes' WHERE id_Paciente = 7;` |
| 16 | Cambiar el teléfono del hospital con ID 5 a "2999999". | `UPDATE HOSPITAL SET telefono='2999999' WHERE id_Hospital = 5;` |
| 17 | Insertar dos nuevos hospitales. | `INSERT INTO HOSPITAL VALUES (22, 'Hospital del Sur', 'Cochabamba', '2233445'), (23, 'Hospital Municipal', 'Santa Cruz', '3344556');` |
| 18 | Listar todos los hospitales ubicados en La Paz. | `SELECT * FROM HOSPITAL WHERE direccion='La Paz';` |
| 19 | Cambiar la especialidad del médico con ID 4 a Neurología. | `UPDATE MEDICO SET especialidad='Neurología' WHERE id_Medico = 4;` |
| 20 | Eliminar al paciente con ID 21. | `DELETE FROM PACIENTE WHERE id_Paciente = 21;` |