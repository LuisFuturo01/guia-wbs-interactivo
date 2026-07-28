# WORKBOOK 5: Programación procedural en SQL - PROCEDIMIENTOS ALMACENADOS

**Materia:** INF-272 Taller de base de datos  
**Docente:** M.Sc. Augusto Cesar Lunasco Cusi  

**Características del SGBD:**
- **Versión:** MySQL 8.0.x (incluida en XAMPP 8.x)
- **Sistema Operativo:** Windows 10/11 (también compatible con Linux y macOS)

---

## I. Forma de ingresar en el SGBD

1. **Paso 1:** Abrimos XAMPP, luego habilitamos Apache y MySQL.
2. **Paso 2:** Verificamos en el panel de control que ambos servicios estén en estado "running".
3. **Paso 3:** Ingresamos a la URL `http://localhost/phpmyadmin/` que nos brinda XAMPP.
4. **Paso 4:** Ingresamos con las credenciales por defecto (Usuario: `root`, Contraseña: `[vacío]`).
5. **Paso 5:** Nos dirigimos a la pestaña "Base de datos".
6. **Paso 6:** Ingresamos el nombre de la base de datos (ej. `prueba_wb3_crear`) y hacemos clic en "Crear".
7. **Paso 7:** Una vez creada, nos dirigimos a la pestaña "SQL".
8. **Paso 8:** En el espacio de trabajo SQL, utilizaremos el área de consultas y el botón "Continuar" para ejecutar nuestro código.

---

## II. Parte Teórica sobre Procedimientos Almacenados

### Definición
Un procedimiento almacenado es un bloque de código PL/SQL que realiza una tarea específica y puede aceptar parámetros de entrada, salida o ambos, sin devolver directamente un valor como una función. Puede contener instrucciones DML, estructuras de control, cursores, llamadas a otros procedimientos o funciones, y puede manipular datos de múltiples tablas.

### Aplicación e Importancia
**¿Cuándo se aplica?**
- Cuando se requiere automatizar tareas frecuentes (ej. inserciones masivas, validaciones, cálculos).
- Para encapsular lógica de negocio y evitar repetición de código.
- Permite una mejor organización y mantenimiento del código PL/SQL.
- Mejora el rendimiento, ya que el código es precompilado.
- Se usa en procesos como: auditorías, carga de datos, envío de reportes, validaciones, etc.

### Estructura Teórica y en XAMPP
A diferencia de Oracle, MySQL no utiliza `IS` ni `AS`. El manejo de errores se hace con `DECLARE EXIT HANDLER FOR SQLEXCEPTION` (o `NOT FOUND`).

**Estructura Real utilizada en XAMPP:**
```sql
DELIMITER $$
CREATE OR REPLACE PROCEDURE nombre_procedimiento (
    IN parametro tipo,
    OUT parametro tipo
)
BEGIN
    -- Declaración de variables
    DECLARE variable tipo;
    
    -- Manejador de excepciones
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        -- Código cuando ocurre un error
    END;
    
    -- Instrucciones
END $$
DELIMITER ;
```
*Nota:* Para modificar un procedimiento, en MariaDB (XAMPP) es válido usar `CREATE OR REPLACE PROCEDURE`.

### Modos de Parámetro
| Modo | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **IN** | Entrada (valor que se pasa al procedimiento, por defecto si no se especifica). | `IN p_id INT` |
| **OUT** | Salida (el procedimiento devuelve un valor a través de él). | `OUT p_nombre VARCHAR(100)` |
| **INOUT** | Entrada y salida (se le pasa un valor y puede ser modificado). | `INOUT p_total INT` |

### Sintaxis Relevante
- **Variables Locales:** `DECLARE v_total INT DEFAULT 0;`
- **Asignación:** `SET v_total = v_total + 1;`
- **Control Condicional:** `IF v_total > 0 THEN ... END IF;`
- **Bucles:** `WHILE i <= 10 DO ... END WHILE;` (El `FOR` no existe en MySQL)
- **Consultas con variables:** `SELECT nombre INTO v_nom FROM DOCENTE WHERE docente_id = 1;`
- **Mensajes (reemplazo de DBMS_OUTPUT):** `SELECT 'Mensaje' AS Resultado;`

---

## II. Parte Práctica sobre Procedimientos

*Trabajamos con el esquema de base de datos hospitalario:* **HOSPITAL, MEDICO, PACIENTE, TRABAJA, ATIENDE, INTERNADO.**

### Ejemplo 1: Mostrar el nombre y especialidad de un médico dado su ID
```sql
DELIMITER $$
CREATE OR REPLACE PROCEDURE mostrar_medico (
    IN p_medico_id INT
)
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_especialidad VARCHAR(100);
    
    -- Manejador de errores
    DECLARE EXIT HANDLER FOR NOT FOUND
    BEGIN
        SELECT 'Médico no encontrado.' AS Mensaje;
    END;
    
    SELECT nombre, especialidad INTO v_nombre, v_especialidad 
    FROM MEDICO WHERE id_Medico = p_medico_id;
    
    SELECT CONCAT('Nombre: ', v_nombre, ' | Especialidad: ', v_especialidad) AS Datos_Medico;
END $$
DELIMITER ;
```
**Para probar:** `CALL mostrar_medico(1);`

### Ejemplo 2: Contar en cuántos hospitales trabaja un médico
```sql
DELIMITER $$
CREATE OR REPLACE PROCEDURE contar_hospitales_medico (
    IN p_medico_id INT, 
    OUT p_total INT
)
BEGIN
    SELECT COUNT(*) INTO p_total
    FROM Trabaja
    WHERE id_Medico = p_medico_id;
END $$
DELIMITER ;
```
**Para probar:** 
```sql
CALL contar_hospitales_medico(3, @total_hospitales);
SELECT @total_hospitales AS 'Total de hospitales del médico 3';
```

### Ejemplo 3: Insertar un paciente internado en un hospital
```sql
DELIMITER $$
CREATE OR REPLACE PROCEDURE registrar_internacion(
    IN p_hospital_id INT,
    IN p_paciente_id INT,
    IN p_fecha DATE
)
BEGIN
    DECLARE v_existe INT;
    
    SELECT COUNT(*) INTO v_existe FROM Internado
    WHERE id_Hospital = p_hospital_id AND id_Paciente = p_paciente_id AND fecha = p_fecha;
    
    IF v_existe = 0 THEN
        INSERT INTO Internado (id_Hospital, id_Paciente, fecha)
        VALUES (p_hospital_id, p_paciente_id, p_fecha);
        SELECT 'Internación registrada correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: El paciente ya está registrado en esa fecha.' AS Mensaje;
    END IF;
END $$
DELIMITER ;
```
**Para probar:** `CALL registrar_internacion(1, 5, '2026-07-24');`

### Ejemplo 4: Obtener el total de atenciones de un paciente
```sql
DELIMITER $$
CREATE OR REPLACE PROCEDURE total_atenciones_paciente (
    IN p_paciente_id INT,
    OUT p_total_atenciones INT
)
BEGIN
    SELECT COUNT(*) INTO p_total_atenciones
    FROM Atiende
    WHERE id_Paciente = p_paciente_id;
END $$
DELIMITER ;
```
**Para probar:** 
```sql
CALL total_atenciones_paciente(2, @atenciones);
SELECT @atenciones AS 'Total de atenciones del paciente 2';
```

---

## III. Práctica (Ejercicios y Soluciones)

**1. Enmascarar el teléfono del médico al consultarlo.**
```sql
DELIMITER $$
CREATE PROCEDURE mostrar_medico_enmascarado(IN p_id_medico INT)
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_telefono VARCHAR(20);
    
    SELECT nombre, telefono INTO v_nombre, v_telefono
    FROM MEDICO WHERE id_medico = p_id_medico;
    
    IF v_nombre IS NOT NULL THEN
        SELECT v_nombre AS Nombre, CONCAT('******', RIGHT(v_telefono, 2)) AS Telefono;
    ELSE
        SELECT 'Médico no encontrado.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**2. Verificar si un paciente existe antes de mostrar sus datos.**
```sql
DELIMITER $$
CREATE PROCEDURE verificar_paciente(IN p_id_paciente INT)
BEGIN
    DECLARE v_existe INT;
    SELECT COUNT(*) INTO v_existe FROM PACIENTE WHERE id_paciente = p_id_paciente;
    
    IF v_existe > 0 THEN
        SELECT * FROM PACIENTE WHERE id_paciente = p_id_paciente;
    ELSE
        SELECT 'Paciente no encontrado.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**3. Registrar un nuevo médico validando que el CI no esté duplicado.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_medico(
    IN p_id_medico INT, IN p_nombre VARCHAR(100), IN p_direccion VARCHAR(255),
    IN p_telefono VARCHAR(20), IN p_ci VARCHAR(20), IN p_especialidad VARCHAR(100)
)
BEGIN
    DECLARE v_existe INT;
    SELECT COUNT(*) INTO v_existe FROM MEDICO WHERE ci = p_ci;
    
    IF v_existe = 0 THEN
        INSERT INTO MEDICO VALUES (p_id_medico, p_nombre, p_direccion, p_telefono, p_ci, p_especialidad);
        SELECT 'Médico registrado correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: el CI ya existe.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**4. Evitar registrar dos veces la atención del mismo paciente por el mismo médico en la misma fecha.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_atencion(
    IN p_id_paciente INT, IN p_id_medico INT, IN p_fecha DATE
)
BEGIN
    DECLARE v_existe INT;
    SELECT COUNT(*) INTO v_existe FROM ATIENDE 
    WHERE id_paciente = p_id_paciente AND id_medico = p_id_medico AND fecha = p_fecha;
    
    IF v_existe = 0 THEN
        INSERT INTO ATIENDE VALUES (p_id_paciente, p_id_medico, p_fecha);
        SELECT 'Atención registrada correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: la atención ya existe para esa fecha.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**5. Bloquear la consulta del historial de atención de un paciente si el usuario no está autorizado.**
```sql
DELIMITER $$
CREATE PROCEDURE consultar_historial(IN p_autorizado BOOLEAN, IN p_id_paciente INT)
BEGIN
    IF p_autorizado = TRUE THEN
        SELECT * FROM ATIENDE WHERE id_paciente = p_id_paciente;
    ELSE
        SELECT 'Acceso denegado. Usuario no autorizado.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**6. Limitar el número de internaciones de un paciente a un máximo de 3 activas.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_internacion(
    IN p_id_hospital INT, IN p_id_paciente INT, IN p_fecha DATE
)
BEGIN
    DECLARE v_cantidad INT;
    SELECT COUNT(*) INTO v_cantidad FROM INTERNADO WHERE id_paciente = p_id_paciente;
    
    IF v_cantidad < 3 THEN
        INSERT INTO INTERNADO VALUES (p_id_hospital, p_id_paciente, p_fecha);
        SELECT 'Internación registrada correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: el paciente alcanzó el máximo de 3 internaciones.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**7. Actualizar la contraseña del médico con una encriptación básica.**
```sql
DELIMITER $$
CREATE PROCEDURE actualizar_password(IN p_id_medico INT, IN p_password VARCHAR(100))
BEGIN
    UPDATE MEDICO SET password = MD5(p_password) WHERE id_medico = p_id_medico;
    SELECT 'Contraseña actualizada correctamente.' AS Mensaje;
END$$
DELIMITER ;
```

**8. Controlar intentos fallidos de inicio de sesión del médico.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_intento_login(IN p_id_medico INT, IN p_login_correcto BOOLEAN)
BEGIN
    IF p_login_correcto = TRUE THEN
        UPDATE MEDICO SET intentos_fallidos = 0 WHERE id_medico = p_id_medico;
        SELECT 'Inicio de sesión correcto.' AS Mensaje;
    ELSE
        UPDATE MEDICO SET intentos_fallidos = intentos_fallidos + 1 WHERE id_medico = p_id_medico;
        SELECT 'Intento fallido registrado.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**9. Mostrar únicamente el nombre del paciente ocultando sus apellidos.**
```sql
DELIMITER $$
CREATE PROCEDURE mostrar_nombre_paciente(IN p_id_paciente INT)
BEGIN
    DECLARE v_nombre VARCHAR(100);
    SELECT nombre INTO v_nombre FROM PACIENTE WHERE id_paciente = p_id_paciente;
    
    IF v_nombre IS NOT NULL THEN
        SELECT SUBSTRING_INDEX(v_nombre, ' ', 1) AS Nombre;
    ELSE
        SELECT 'Paciente no encontrado.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**10. Eliminar un registro de atención médica previa confirmación.**
```sql
DELIMITER $$
CREATE PROCEDURE eliminar_atencion(
    IN p_id_paciente INT, IN p_id_medico INT, IN p_confirmar BOOLEAN
)
BEGIN
    IF p_confirmar = TRUE THEN
        DELETE FROM ATIENDE WHERE id_paciente = p_id_paciente AND id_medico = p_id_medico;
        SELECT 'Registro eliminado correctamente.' AS Mensaje;
    ELSE
        SELECT 'Operación cancelada.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**11. Registrar una atención médica validando que existan el médico y el paciente.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_atencion_validada(
    IN p_id_paciente INT, IN p_id_medico INT, IN p_fecha DATE
)
BEGIN
    DECLARE v_medico INT;
    DECLARE v_paciente INT;
    
    SELECT COUNT(*) INTO v_medico FROM MEDICO WHERE id_medico = p_id_medico;
    SELECT COUNT(*) INTO v_paciente FROM PACIENTE WHERE id_paciente = p_id_paciente;
    
    IF v_medico > 0 AND v_paciente > 0 THEN
        INSERT INTO ATIENDE VALUES (p_id_paciente, p_id_medico, p_fecha);
        SELECT 'Atención registrada correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: médico o paciente inexistente.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**12. Listar los médicos que atendieron a un paciente enmascarando parcialmente sus nombres.**
```sql
DELIMITER $$
CREATE PROCEDURE listar_medicos_paciente(IN p_id_paciente INT)
BEGIN
    SELECT CONCAT(LEFT(M.nombre, 1), '******') AS Medico, A.fecha 
    FROM MEDICO M 
    INNER JOIN ATIENDE A ON M.id_medico = A.id_medico 
    WHERE A.id_paciente = p_id_paciente;
END$$
DELIMITER ;
```

**13. Contar cuántos pacientes ha atendido un médico específico en su historial.**
```sql
DELIMITER $$
CREATE PROCEDURE contar_pacientes_medico(IN p_id_medico INT)
BEGIN
    SELECT COUNT(id_Paciente) AS Total_Pacientes 
    FROM Atiende WHERE id_Medico = p_id_medico;
END$$
DELIMITER ;
```

**14. Actualizar la especialidad de un médico verificando que el nuevo valor no esté vacío.**
```sql
DELIMITER $$
CREATE PROCEDURE actualizar_especialidad(
    IN p_id_medico INT, IN p_nueva_especialidad VARCHAR(100)
)
BEGIN
    IF p_nueva_especialidad != '' THEN
        UPDATE MEDICO SET especialidad = p_nueva_especialidad WHERE id_Medico = p_id_medico;
        SELECT 'Especialidad actualizada correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: La especialidad no puede estar vacía.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**15. Listar los nombres de los hospitales donde trabaja un médico ingresando su CI.**
```sql
DELIMITER $$
CREATE PROCEDURE hospitales_por_medico(IN p_ci_medico VARCHAR(20))
BEGIN
    SELECT H.nombre FROM HOSPITAL H 
    INNER JOIN Trabaja T ON H.id_Hospital = T.id_Hospital 
    INNER JOIN MEDICO M ON T.id_Medico = M.id_Medico 
    WHERE M.ci = p_ci_medico;
END$$
DELIMITER ;
```

**16. Registrar un nuevo hospital verificando que el nombre no exista previamente en el sistema.**
```sql
DELIMITER $$
CREATE PROCEDURE registrar_hospital(
    IN p_id_hospital INT, IN p_nombre VARCHAR(100), IN p_direccion VARCHAR(100), IN p_telefono VARCHAR(20)
)
BEGIN
    DECLARE v_existe INT;
    SELECT COUNT(*) INTO v_existe FROM HOSPITAL WHERE nombre = p_nombre;
    
    IF v_existe = 0 THEN
        INSERT INTO HOSPITAL (id_Hospital, nombre, direccion, telefono) 
        VALUES (p_id_hospital, p_nombre, p_direccion, p_telefono);
        SELECT 'Hospital registrado exitosamente.' AS Mensaje;
    ELSE
        SELECT 'Error: Un hospital con ese nombre ya existe.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

**17. Mostrar la fecha de la última atención médica que recibió un paciente específico.**
```sql
DELIMITER $$
CREATE PROCEDURE ultima_atencion_paciente(IN p_id_paciente INT)
BEGIN
    SELECT MAX(fecha) AS Ultima_Atencion FROM Atiende WHERE id_Paciente = p_id_paciente;
END$$
DELIMITER ;
```

**18. Eliminar la internación de un paciente ingresando la fecha y su código identificador.**
```sql
DELIMITER $$
CREATE PROCEDURE eliminar_internacion(IN p_id_paciente INT, IN p_fecha DATE)
BEGIN
    DELETE FROM Internado WHERE id_Paciente = p_id_paciente AND fecha = p_fecha;
    SELECT 'Registro de internación eliminado del sistema.' AS Mensaje;
END$$
DELIMITER ;
```

**19. Contar cuántos médicos especialistas en 'Cardiología' trabajan en un hospital determinado.**
```sql
DELIMITER $$
CREATE PROCEDURE contar_cardiologos_hospital(IN p_id_hospital INT)
BEGIN
    SELECT COUNT(M.id_Medico) AS Total_Cardiologos FROM MEDICO M 
    INNER JOIN Trabaja T ON M.id_Medico = T.id_Medico 
    WHERE T.id_Hospital = p_id_hospital AND M.especialidad = 'Cardiología';
END$$
DELIMITER ;
```

**20. Cambiar el teléfono de un paciente si el nuevo número tiene exactamente ocho dígitos.**
```sql
DELIMITER $$
CREATE PROCEDURE actualizar_telefono_paciente(IN p_id_paciente INT, IN p_nuevo_telefono VARCHAR(20))
BEGIN
    IF LENGTH(p_nuevo_telefono) = 8 THEN
        UPDATE PACIENTE SET telefono = p_nuevo_telefono WHERE id_Paciente = p_id_paciente;
        SELECT 'Teléfono de paciente actualizado correctamente.' AS Mensaje;
    ELSE
        SELECT 'Error: El formato del teléfono debe tener 8 dígitos.' AS Mensaje;
    END IF;
END$$
DELIMITER ;
```

---

## Ejercicios Recreativos

**1. Generar una tabla de 20 registros con la secuencia de Tribonacci para asignar turnos a médicos.**
```sql
DELIMITER $$
CREATE PROCEDURE generar_turnos_tribonacci()
BEGIN
    DECLARE v_contador INT DEFAULT 1;
    DECLARE v_a INT DEFAULT 0;
    DECLARE v_b INT DEFAULT 1;
    DECLARE v_c INT DEFAULT 1;
    DECLARE v_siguiente INT;
    DECLARE v_nombre VARCHAR(50);
    DECLARE v_estado INT;
    
    DROP TABLE IF EXISTS TURNOS_TRIBONACCI;
    CREATE TABLE TURNOS_TRIBONACCI (
        No_Turno INT,
        Medico VARCHAR(50),
        Habilitado INT
    );
    
    WHILE v_contador <= 20 DO
        IF v_contador % 3 = 1 THEN SET v_nombre = 'Dr. House';
        ELSEIF v_contador % 3 = 2 THEN SET v_nombre = 'Dra. Grey';
        ELSE SET v_nombre = 'Dr. Strange';
        END IF;
        
        SET v_estado = v_contador % 2;
        INSERT INTO TURNOS_TRIBONACCI (No_Turno, Medico, Habilitado) VALUES (v_a, v_nombre, v_estado);
        
        SET v_siguiente = v_a + v_b + v_c;
        SET v_a = v_b;
        SET v_b = v_c;
        SET v_c = v_siguiente;
        SET v_contador = v_contador + 1;
    END WHILE;
END$$
DELIMITER ;
```

**2. Generar una tabla de 30 registros con la secuencia de Fibonacci para crear correos de pacientes.**
```sql
DELIMITER $$
CREATE PROCEDURE generar_correos_fibonacci()
BEGIN
    DECLARE v_contador INT DEFAULT 1;
    DECLARE v_a INT DEFAULT 0;
    DECLARE v_b INT DEFAULT 1;
    DECLARE v_siguiente INT;
    DECLARE v_nombre VARCHAR(50);
    
    DROP TABLE IF EXISTS CORREOS_FIBONACCI;
    CREATE TABLE CORREOS_FIBONACCI (
        Id_Registro INT,
        Nombre VARCHAR(50),
        Correo_Asignado VARCHAR(100)
    );
    
    WHILE v_contador <= 30 DO
        IF v_contador % 2 = 1 THEN SET v_nombre = 'Paciente_A';
        ELSE SET v_nombre = 'Paciente_B';
        END IF;
        
        INSERT INTO CORREOS_FIBONACCI (Id_Registro, Nombre, Correo_Asignado) 
        VALUES (v_a, v_nombre, CONCAT('paciente', v_a, '@hospital.com'));
        
        SET v_siguiente = v_a + v_b;
        SET v_a = v_b;
        SET v_b = v_siguiente;
        SET v_contador = v_contador + 1;
    END WHILE;
END$$
DELIMITER ;
```

**3. Actualizar la especialidad a 'Medicina General' de la tabla MEDICO cuyo id_Medico es par.**
```sql
DELIMITER $$
CREATE PROCEDURE actualizar_especialidad_pares()
BEGIN
    UPDATE MEDICO SET especialidad = 'Medicina General' WHERE id_Medico % 2 = 0;
    SELECT 'Especialidades actualizadas para médicos con ID par.' AS Mensaje;
END$$
DELIMITER ;
```

**4. Eliminar los registros de la tabla Internado cuyo id_Paciente es impar.**
```sql
DELIMITER $$
CREATE PROCEDURE eliminar_internaciones_impares()
BEGIN
    DELETE FROM Internado WHERE id_Paciente % 2 <> 0;
    SELECT 'Internaciones de pacientes con ID impar eliminadas.' AS Mensaje;
END$$
DELIMITER ;
```