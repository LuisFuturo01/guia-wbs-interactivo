# WORKBOOK 4: Programación Procedural - Funciones MySQL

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
**Paso 4:** Ingresamos con las credenciales por defecto (**Usuario:** `root`, **Contraseña:** `<vacío>`).
**Paso 5:** Nos dirigimos a la pestaña **"Bases de datos"**.
**Paso 6:** Ingresamos el nombre de la base de datos (ej. `prueba_wb3_crear`), seleccionamos la intercalación y la creamos.
**Paso 7:** Una vez creada, seleccionamos la base de datos y nos dirigimos a la pestaña **"SQL"**.
**Paso 8:** Identificamos el **Espacio de trabajo SQL**, que consta del Área de Consultas (donde se escribe el código), el Botón de Ejecutar Consulta (Continuar) y el Área de Resultado de la Consulta.

---

## II. Parte Teórica sobre Funciones

**Definición:**
Una función es un bloque de código almacenado que retorna un valor único, puede aceptar parámetros de entrada y es invocable desde SQL o PL/SQL.

**Aplicación e Importancia:**
* **¿Cuándo se aplica?** Para encapsular lógica reutilizable que retorna un único valor, para cálculos específicos, validaciones o transformaciones, y cuando se necesita invocar procesamiento dentro de consultas SQL (`SELECT`, `WHERE`, etc.).
* **Importancia:** Mejora la reutilización, el mantenimiento, la organización de código, y el rendimiento (al estar precompilado).

### Estructura de una Función (MySQL / XAMPP)

En MySQL es necesario cambiar temporalmente el delimitador usando `DELIMITER $$` ya que el cuerpo de la función contiene múltiples sentencias terminadas en `;`.

```sql
DELIMITER $$
CREATE FUNCTION nombre_funcion(
    parametro tipo
)
RETURNS tipo_retorno
DETERMINISTIC
BEGIN
    DECLARE variable tipo;
    -- Cuerpo de la función
    RETURN valor;
END $$
DELIMITER ;
```

**Notas Importantes:**
* **`RETURNS` vs `RETURN`:** `RETURNS` indica el tipo de dato que devolverá, y `RETURN` devuelve el valor final.
* **`DETERMINISTIC`:** Indica que para los mismos parámetros, la función siempre devuelve el mismo resultado.
* **Parámetros:** En MySQL, los parámetros de una función **siempre son de entrada (`IN`)**. No se permiten los modos `OUT` ni `IN OUT` en funciones (solo en procedimientos).
* **Eliminar Función:** `DROP FUNCTION IF EXISTS nombre_funcion;`

### Cuadro de Sintaxis Básica

| Categoría | Sintaxis | Ejemplo |
| :--- | :--- | :--- |
| **Declaración** | `DECLARE variable tipo;` | `DECLARE v_nombre VARCHAR(100);` |
| **Asignación** | `SET variable = expresión;` | `SET v_total = 10 + 5;` |
| **IF** | `IF condición THEN ... END IF;` | `IF v_nota >= 51 THEN SET v_estado = 'Aprobado'; END IF;` |
| **IF ELSE** | `IF condición THEN ... ELSE ... END IF;` | `IF v_nota >= 51 THEN ... ELSE SET v_estado='Reprobado'; END IF;` |
| **CASE** | `CASE WHEN condición THEN ... ELSE ... END CASE;` | `CASE WHEN v_edad >= 18 THEN SET v_estado='Adulto'; ELSE ... END CASE;` |
| **WHILE** | `WHILE condición DO ... END WHILE;` | `WHILE v_cont <= 10 DO SET v_cont = v_cont + 1; END WHILE;` |
| **REPEAT** | `REPEAT ... UNTIL condición END REPEAT;` | `REPEAT SET v_cont=v_cont+1; UNTIL v_cont>10 END REPEAT;` |
| **LOOP** | `label: LOOP ... LEAVE label; END LOOP;` | `ciclo: LOOP IF v_cont>10 THEN LEAVE ciclo; END IF; ... END LOOP;` |
| **SELECT INTO** | `SELECT columna INTO variable FROM...` | `SELECT nombre INTO v_nombre FROM MEDICO WHERE id_medico=1;` |
| **CONCAT** | `CONCAT(cadena1, cadena2, ...)` | `SET v_texto = CONCAT('Hospital: ', v_nombre);` |

---

## III. Parte Práctica - Ejemplos Base

El workbook utiliza el modelo de base de datos de Hospitales, Médicos y Pacientes (HOSPITAL, MEDICO, PACIENTE, TRABAJA, ATIENDE, INTERNADO, TELEFONO_HOSPITAL).

### Ejemplo 1: Obtener el nombre de un hospital por ID
```sql
DELIMITER $$
CREATE FUNCTION nombre_hospital (p_id_hospital INT)
RETURNS VARCHAR(100)
DETERMINISTIC
BEGIN
    DECLARE v_nombre VARCHAR(100);
    SELECT nombre INTO v_nombre FROM HOSPITAL WHERE id_Hospital = p_id_hospital;
    RETURN v_nombre;
END $$
DELIMITER ;
```
* **Prueba:** `SELECT nombre_hospital(5) AS nombre_hospital;`

### Ejemplo 2: Obtener la especialidad de un médico
```sql
DELIMITER $$
CREATE FUNCTION especialidad_medico (p_id_medico INT)
RETURNS VARCHAR(100)
DETERMINISTIC
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    SELECT especialidad INTO v_especialidad FROM MEDICO WHERE id_medico = p_id_medico;
    RETURN v_especialidad;
END $$
DELIMITER ;
```
* **Prueba:** `SELECT especialidad_medico(8) AS especialidad;`

### Ejemplo 3: Contar cuántos médicos trabajan en un hospital
```sql
DELIMITER $$
CREATE FUNCTION cantidad_medicos (p_id_hospital INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM TRABAJA WHERE id_Hospital = p_id_hospital;
    RETURN v_total;
END $$
DELIMITER ;
```
* **Prueba:** `SELECT cantidad_medicos(1) AS total_medicos;`

### Ejemplo 4: Contar la cantidad de pacientes internados
```sql
DELIMITER $$
CREATE FUNCTION cantidad_internados (p_id_hospital INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM INTERNADO WHERE id_Hospital = p_id_hospital;
    RETURN v_total;
END $$
DELIMITER ;
```
* **Prueba:** `SELECT cantidad_internados(2) AS pacientes_internados;`

---

## IV. Prácticas y Soluciones (20 Ejercicios)

**1. Obtener el nombre de un hospital mediante su ID.**
*(Resuelto en el Ejemplo 1).*

**2. Obtener el nombre de un médico mediante su ID.**
```sql
DELIMITER $$
CREATE FUNCTION nombre_medico(p_id_medico INT) RETURNS VARCHAR(100) DETERMINISTIC
BEGIN
    DECLARE v_nombre VARCHAR(100);
    SELECT nombre INTO v_nombre FROM MEDICO WHERE id_medico = p_id_medico;
    RETURN v_nombre;
END $$
DELIMITER ;
-- Prueba: SELECT nombre_medico(3);
```

**3. Obtener la especialidad de un médico.**
*(Resuelto en el Ejemplo 2).*

**4. Obtener el número de teléfono de un hospital.**
```sql
DELIMITER $$
CREATE FUNCTION telefono_hospital(p_id_hospital INT) RETURNS VARCHAR(20) DETERMINISTIC
BEGIN
    DECLARE v_telefono VARCHAR(20);
    SELECT telefono INTO v_telefono FROM TELEFONO_HOSPITAL WHERE id_Hospital = p_id_hospital LIMIT 1;
    RETURN v_telefono;
END $$
DELIMITER ;
-- Prueba: SELECT telefono_hospital(5);
```

**5. Contar cuántos médicos trabajan en un hospital.**
*(Resuelto en el Ejemplo 3).*

**6. Contar cuántos pacientes están internados en un hospital.**
*(Resuelto en el Ejemplo 4).*

**7. Contar el total de hospitales registrados en el sistema.**
```sql
DELIMITER $$
CREATE FUNCTION total_hospitales() RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM HOSPITAL;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT total_hospitales();
```

**8. Verificar si un médico pertenece a la especialidad de Cardiología.**
```sql
DELIMITER $$
CREATE FUNCTION es_cardiologo(p_id_medico INT) RETURNS VARCHAR(2) DETERMINISTIC
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    SELECT especialidad INTO v_especialidad FROM MEDICO WHERE id_medico = p_id_medico;
    IF v_especialidad = 'Cardiologia' THEN RETURN 'Si'; ELSE RETURN 'No'; END IF;
END $$
DELIMITER ;
-- Prueba: SELECT es_cardiologo(5);
```

**9. Obtener la dirección de un paciente mediante su ID.**
```sql
DELIMITER $$
CREATE FUNCTION direccion_paciente(p_id_paciente INT) RETURNS VARCHAR(255) DETERMINISTIC
BEGIN
    DECLARE v_direccion VARCHAR(255);
    SELECT direccion INTO v_direccion FROM PACIENTE WHERE id_paciente = p_id_paciente;
    RETURN v_direccion;
END $$
DELIMITER ;
-- Prueba: SELECT direccion_paciente(7);
```

**10. Contar cuántos pacientes ha atendido un médico.**
```sql
DELIMITER $$
CREATE FUNCTION pacientes_atendidos(p_id_medico INT) RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM ATIENDE WHERE id_medico = p_id_medico;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT pacientes_atendidos(5);
```

**11. Obtener el teléfono de un hospital por su ID.**
*(Similar al ejercicio 4).*
```sql
DELIMITER $$
CREATE FUNCTION obtener_telefono_hospital(p_id_hospital INT) RETURNS VARCHAR(20) DETERMINISTIC
BEGIN
    DECLARE v_telefono VARCHAR(20);
    SELECT telefono INTO v_telefono FROM TELEFONO_HOSPITAL WHERE id_Hospital = p_id_hospital LIMIT 1;
    RETURN v_telefono;
END $$
DELIMITER ;
-- Prueba: SELECT obtener_telefono_hospital(5);
```

**12. Contar cuántos médicos trabajan en un hospital.**
*(Similar al ejercicio 5).*
```sql
DELIMITER $$
CREATE FUNCTION total_medicos_hospital(p_id_hospital INT) RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM TRABAJA WHERE id_Hospital = p_id_hospital;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT total_medicos_hospital(1);
```

**13. Obtener la dirección de un paciente por su CI.**
```sql
DELIMITER $$
CREATE FUNCTION direccion_por_ci(p_ci VARCHAR(20)) RETURNS VARCHAR(255) DETERMINISTIC
BEGIN
    DECLARE v_direccion VARCHAR(255);
    SELECT direccion INTO v_direccion FROM PACIENTE WHERE ci = p_ci;
    RETURN v_direccion;
END $$
DELIMITER ;
-- Prueba: SELECT direccion_por_ci('87654321');
```

**14. Verificar si un paciente está internado en algún hospital.**
```sql
DELIMITER $$
CREATE FUNCTION esta_internado(p_id_paciente INT) RETURNS VARCHAR(2) DETERMINISTIC
BEGIN
    DECLARE v_cantidad INT;
    SELECT COUNT(*) INTO v_cantidad FROM INTERNADO WHERE id_Paciente = p_id_paciente;
    IF v_cantidad > 0 THEN RETURN 'Si'; ELSE RETURN 'No'; END IF;
END $$
DELIMITER ;
-- Prueba: SELECT esta_internado(3);
```

**15. Obtener la especialidad de un médico.**
*(Similar al ejercicio 3).*
```sql
DELIMITER $$
CREATE FUNCTION obtener_especialidad(p_id_medico INT) RETURNS VARCHAR(100) DETERMINISTIC
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    SELECT especialidad INTO v_especialidad FROM MEDICO WHERE id_Medico = p_id_medico;
    RETURN v_especialidad;
END $$
DELIMITER ;
-- Prueba: SELECT obtener_especialidad(2);
```

**16. Contar cuántas veces ha atendido un médico.**
*(Similar al ejercicio 10).*
```sql
DELIMITER $$
CREATE FUNCTION atenciones_medico(p_id_medico INT) RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM ATIENDE WHERE id_Medico = p_id_medico;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT atenciones_medico(4);
```

**17. Total de pacientes internados en un hospital.**
*(Similar al ejercicio 6).*
```sql
DELIMITER $$
CREATE FUNCTION total_pacientes_internados(p_id_hospital INT) RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM INTERNADO WHERE id_Hospital = p_id_hospital;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT total_pacientes_internados(3);
```

**18. Verificar si un médico atendió a un paciente especifico.**
```sql
DELIMITER $$
CREATE FUNCTION atendio_a_paciente(p_id_medico INT, p_id_paciente INT) RETURNS VARCHAR(2) DETERMINISTIC
BEGIN
    DECLARE v_cantidad INT;
    SELECT COUNT(*) INTO v_cantidad FROM ATIENDE WHERE id_Medico = p_id_medico AND id_Paciente = p_id_paciente;
    IF v_cantidad > 0 THEN RETURN 'Si'; ELSE RETURN 'No'; END IF;
END $$
DELIMITER ;
-- Prueba: SELECT atendio_a_paciente(2, 7);
```

**19. Devolver la fecha más reciente en la que fue atendido un paciente.**
```sql
DELIMITER $$
CREATE FUNCTION ultima_atencion(p_id_paciente INT) RETURNS DATE DETERMINISTIC
BEGIN
    DECLARE v_fecha DATE;
    SELECT MAX(fecha) INTO v_fecha FROM ATIENDE WHERE id_Paciente = p_id_paciente;
    RETURN v_fecha;
END $$
DELIMITER ;
-- Prueba: SELECT ultima_atencion(10);
```

**20. Total de hospitales registrados en el sistema.**
*(Similar al ejercicio 7).*
```sql
DELIMITER $$
CREATE FUNCTION cantidad_hospitales() RETURNS INT DETERMINISTIC
BEGIN
    DECLARE v_total INT;
    SELECT COUNT(*) INTO v_total FROM HOSPITAL;
    RETURN v_total;
END $$
DELIMITER ;
-- Prueba: SELECT cantidad_hospitales();