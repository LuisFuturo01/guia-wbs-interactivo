# WORKBOOK 8: Programación procedural en SQL - TRIGGERS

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

## II. Parte Teórica sobre Triggers

### Definición
Un trigger es un objeto de la base de datos que contiene un bloque de instrucciones SQL y se ejecuta automáticamente cuando ocurre un evento (`INSERT`, `UPDATE` o `DELETE`) sobre una tabla. En MySQL, un trigger puede ejecutarse antes (`BEFORE`) o después (`AFTER`) de una operación DML y siempre actúa a nivel de fila (`FOR EACH ROW`), ejecutándose una vez por cada registro afectado.

### Aplicación e Importancia
**¿Cuándo se aplica?**
- Cuando se requiere ejecutar automáticamente una acción al realizar una operación `INSERT`, `UPDATE` o `DELETE` sobre una tabla.
- Cuando se desea validar datos antes o después de que sean almacenados.
- Cuando es necesario mantener la integridad y consistencia de la información.
- Cuando se requiere registrar automáticamente auditorías o historiales de cambios.
- Cuando se desea automatizar procesos sin intervención manual.

**Importancia:**
Permiten automatizar tareas dentro de la base de datos, manteniendo la integridad de los datos, reduciendo errores y garantizando el cumplimiento de las reglas del negocio.

### Estructura de un Trigger en MySQL
```sql
DELIMITER //
CREATE TRIGGER nombre_trigger
{BEFORE | AFTER} {INSERT | UPDATE | DELETE}
ON nombre_tabla
FOR EACH ROW
BEGIN
    -- Declaración de variables (opcional)
    DECLARE var1 tipo_variable;
    
    -- Cuerpo del trigger, instrucciones SQL
    -- Se pueden usar las pseudo-tablas NEW y OLD
END //
DELIMITER ;
```
*Nota:* Se utiliza `DELIMITER //` para cambiar temporalmente el punto y coma (`;`) estándar, permitiendo que MySQL procese todo el bloque del trigger sin interrumpirse.

### Pseudo-tablas NEW y OLD
- **`NEW`:** Permite acceder a los valores nuevos que se intentan insertar o actualizar. Disponible en `INSERT` y `UPDATE`.
- **`OLD`:** Permite acceder a los valores anteriores antes de ser modificados o eliminados. Disponible en `UPDATE` y `DELETE`.

### Control de Errores
Para cancelar una transacción y mostrar un error, se utiliza:
`SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'Mensaje de error';`
*(45000 es el código para excepciones definidas por el usuario).*

---

## II. Parte Práctica (Ejemplos Base)

*Trabajamos con el esquema de base de datos hospitalario:* **HOSPITAL, TELEFONO_HOSPITAL, MEDICO, PACIENTE, TRABAJA, ATIENDE, INTERNADO.**

### Ejemplo 1: Auditoría de inserción de pacientes
*Descripción:* Registra automáticamente en una tabla de auditoría cada vez que se inserte un nuevo paciente.
```sql
CREATE TABLE AUDITORIA_PACIENTE (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente INT,
    accion VARCHAR(50),
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_log_insert_paciente
AFTER INSERT ON PACIENTE
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_PACIENTE(id_paciente, accion, fecha)
    VALUES (NEW.id_paciente, 'Inserción', NOW());
END //
DELIMITER ;
```

### Ejemplo 2: Validar el número de teléfono de un paciente
*Descripción:* Impide registrar un paciente cuyo teléfono no tenga exactamente 8 dígitos.
```sql
DELIMITER //
CREATE TRIGGER trg_validar_telefono
BEFORE INSERT ON PACIENTE
FOR EACH ROW
BEGIN
    IF LENGTH(NEW.telefono) <> 8 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El teléfono debe tener 8 dígitos.';
    END IF;
END //
DELIMITER ;
```

### Ejemplo 3: Bitácora de cambios del teléfono de un médico
*Descripción:* Registra automáticamente el teléfono anterior y el nuevo cuando se modifica un médico.
```sql
CREATE TABLE AUDITORIA_MEDICO (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_medico INT,
    telefono_anterior VARCHAR(20),
    telefono_nuevo VARCHAR(20),
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_log_update_medico
AFTER UPDATE ON MEDICO
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_MEDICO(id_medico, telefono_anterior, telefono_nuevo, fecha) 
    VALUES (NEW.id_medico, OLD.telefono, NEW.telefono, NOW());
END //
DELIMITER ;
```

### Ejemplo 4: Prohibir eliminación de médicos que atienden paciente
*Descripción:* Evita eliminar un médico que tiene registros en la tabla ATIENDE.
```sql
DELIMITER //
CREATE TRIGGER trg_prevent_delete_medico
BEFORE DELETE ON MEDICO
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM ATIENDE WHERE id_medico = OLD.id_medico;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'No se puede eliminar: el médico atiende pacientes.';
    END IF;
END //
DELIMITER ;
```

---

## III. Práctica (Ejercicios y Soluciones)

**1. Registrar automáticamente la fecha y hora de inserción de un hospital en una tabla de auditoría cada vez que se agregue un nuevo hospital.**
```sql
CREATE TABLE AUDITORIA_HOSPITAL (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_hospital INT,
    accion VARCHAR(30),
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_insert_hospital
AFTER INSERT ON HOSPITAL
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_HOSPITAL (id_hospital, accion, fecha)
    VALUES (NEW.id_Hospital, 'Inserción', NOW());
END //
DELIMITER ;
```

**2. Impedir registrar un paciente cuyo teléfono no tenga exactamente 8 dígitos.**
```sql
DELIMITER //
CREATE TRIGGER trg_validar_telefono_pac
BEFORE INSERT ON PACIENTE
FOR EACH ROW
BEGIN
    IF LENGTH(NEW.telefono) <> 8 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El teléfono debe tener 8 dígitos.';
    END IF;
END //
DELIMITER ;
```

**3. Evitar registrar un médico cuya especialidad esté vacía.**
```sql
DELIMITER //
CREATE TRIGGER trg_validar_especialidad
BEFORE INSERT ON MEDICO
FOR EACH ROW
BEGIN
    IF NEW.especialidad = '' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'La especialidad es obligatoria.';
    END IF;
END //
DELIMITER ;
```

**4. Registrar en una tabla de auditoría los cambios realizados al teléfono de un paciente.**
```sql
CREATE TABLE AUDITORIA_PACIENTE_TEL (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente INT,
    telefono_anterior VARCHAR(20),
    telefono_nuevo VARCHAR(20),
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_update_paciente
AFTER UPDATE ON PACIENTE
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_PACIENTE_TEL (id_paciente, telefono_anterior, telefono_nuevo, fecha)
    VALUES (NEW.id_paciente, OLD.telefono, NEW.telefono, NOW());
END //
DELIMITER ;
```

**5. Impedir eliminar un hospital que tenga médicos asignados.**
```sql
DELIMITER //
CREATE TRIGGER trg_delete_hospital
BEFORE DELETE ON HOSPITAL
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM TRABAJA WHERE id_hospital = OLD.id_Hospital;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'No se puede eliminar el hospital porque tiene médicos asignados.';
    END IF;
END //
DELIMITER ;
```

**6. Impedir actualizar el teléfono de un paciente con un número de menos de 8 dígitos.**
```sql
DELIMITER //
CREATE TRIGGER trg_update_telefono
BEFORE UPDATE ON PACIENTE
FOR EACH ROW
BEGIN
    IF LENGTH(NEW.telefono) <> 8 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El teléfono debe tener 8 dígitos.';
    END IF;
END //
DELIMITER ;
```

**7. Registrar automáticamente la eliminación de un médico en una tabla de auditoría.**
```sql
CREATE TABLE AUDITORIA_BAJA_MEDICO (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_medico INT,
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_delete_medico
AFTER DELETE ON MEDICO
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_BAJA_MEDICO (id_medico, fecha) VALUES (OLD.id_medico, NOW());
END //
DELIMITER ;
```

**8. Evitar registrar un hospital cuyo nombre ya exista.**
```sql
DELIMITER //
CREATE TRIGGER trg_validar_hospital
BEFORE INSERT ON HOSPITAL
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM HOSPITAL WHERE nombre LIKE NEW.nombre;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El hospital ya existe.';
    END IF;
END //
DELIMITER ;
```

**9. Impedir eliminar un paciente que tenga registros de atención médica.**
```sql
DELIMITER //
CREATE TRIGGER trg_delete_paciente
BEFORE DELETE ON PACIENTE
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM ATIENDE WHERE id_paciente = OLD.id_paciente;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'No se puede eliminar el paciente porque tiene atenciones registradas.';
    END IF;
END //
DELIMITER ;
```

**10. Registrar automáticamente cada actualización realizada sobre un hospital en una tabla de auditoría.**
```sql
CREATE TABLE AUDITORIA_UPDATE_HOSPITAL (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_hospital INT,
    fecha DATETIME
);

DELIMITER //
CREATE TRIGGER trg_update_hospital
AFTER UPDATE ON HOSPITAL
FOR EACH ROW
BEGIN
    INSERT INTO AUDITORIA_UPDATE_HOSPITAL (id_hospital, fecha) VALUES (NEW.id_Hospital, NOW());
END //
DELIMITER ;
```

**11. Impedir registrar una internación en la tabla INTERNADO si la fecha ingresada es mayor a la fecha actual (evitar internaciones con fechas futuras).**
```sql
DELIMITER //
CREATE TRIGGER trg_check_fecha_internado
BEFORE INSERT ON INTERNADO
FOR EACH ROW
BEGIN
    IF NEW.fecha > CURDATE() THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'No se puede registrar una internación con fecha futura.';
    END IF;
END //
DELIMITER ;
```

**12. Convertir automáticamente a mayúsculas los campos nombre y especialidad de la tabla MEDICO antes de que se realice una inserción o actualización.**
```sql
DELIMITER //
CREATE TRIGGER trg_medico_upper_insert
BEFORE INSERT ON MEDICO
FOR EACH ROW
BEGIN
    SET NEW.nombre = UPPER(NEW.nombre);
    SET NEW.especialidad = UPPER(NEW.especialidad);
END //

CREATE TRIGGER trg_medico_upper_update
BEFORE UPDATE ON MEDICO
FOR EACH ROW
BEGIN
    SET NEW.nombre = UPPER(NEW.nombre);
    SET NEW.especialidad = UPPER(NEW.especialidad);
END //
DELIMITER ;
```

**13. Impedir asociar a un médico con un nuevo hospital en la tabla TRABAJA si dicho médico ya se encuentra asignado a 3 o más hospitales.**
```sql
DELIMITER //
CREATE TRIGGER trg_limit_hospitales_medico
BEFORE INSERT ON TRABAJA
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM TRABAJA WHERE id_medico = NEW.id_medico;
    
    IF v_count >= 3 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El médico ya se encuentra asignado a 3 o más hospitales.';
    END IF;
END //
DELIMITER ;
```

**14. Registrar automáticamente en una tabla de auditoría la eliminación de cualquier registro de la tabla INTERNADO, guardando los datos eliminados, el usuario y la fecha del sistema.**
```sql
CREATE TABLE IF NOT EXISTS AUDIT_INTERNADO (
    id_Hospital INT,
    id_paciente INT,
    fecha DATE,
    usuario VARCHAR(100),
    fecha_eliminacion DATETIME
);

DELIMITER //
CREATE TRIGGER trg_audit_delete_internado
AFTER DELETE ON INTERNADO
FOR EACH ROW
BEGIN
    INSERT INTO AUDIT_INTERNADO (id_Hospital, id_paciente, fecha, usuario, fecha_eliminacion)
    VALUES (OLD.id_Hospital, OLD.id_paciente, OLD.fecha, USER(), NOW());
END //
DELIMITER ;
```

**15. Evitar registrar una atención médica en la tabla ATIENDE si el médico ingresado no trabaja en ningún hospital (es decir, si no tiene registros previos en la tabla TRABAJA).**
```sql
DELIMITER //
CREATE TRIGGER trg_check_medico_trabaja
BEFORE INSERT ON ATIENDE
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM TRABAJA WHERE id_medico = NEW.id_medico;
    
    IF v_count = 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El médico no trabaja en ningún hospital registrado.';
    END IF;
END //
DELIMITER ;
```

**16. Impedir agregar un nuevo registro a la tabla TELEFONO_HOSPITAL si el hospital correspondiente ya cuenta con 5 o más números telefónicos registrados.**
```sql
DELIMITER //
CREATE TRIGGER trg_limit_telefonos_hospital
BEFORE INSERT ON TELEFONO_HOSPITAL
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM TELEFONO_HOSPITAL WHERE id_Hospital = NEW.id_Hospital;
    
    IF v_count >= 5 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El hospital ya cuenta con 5 o más números telefónicos registrados.';
    END IF;
END //
DELIMITER ;
```

**17. Impedir la eliminación de un registro de la tabla MEDICO si este posee atenciones registradas en la tabla ATIENDE.**
```sql
DELIMITER //
CREATE TRIGGER trg_delete_medico_atiende
BEFORE DELETE ON MEDICO
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM ATIENDE WHERE id_medico = OLD.id_medico;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'No se puede eliminar el médico porque tiene atenciones registradas.';
    END IF;
END //
DELIMITER ;
```

**18. Impedir registrar una internación para un paciente en la tabla INTERNADO si el paciente ya cuenta con otra internación registrada en esa misma fecha.**
```sql
DELIMITER //
CREATE TRIGGER trg_check_internado_duplicado
BEFORE INSERT ON INTERNADO
FOR EACH ROW
BEGIN
    DECLARE v_count INT;
    SELECT COUNT(*) INTO v_count FROM INTERNADO WHERE id_paciente = NEW.id_paciente AND fecha = NEW.fecha;
    
    IF v_count > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El paciente ya cuenta con una internación registrada en esta misma fecha.';
    END IF;
END //
DELIMITER ;
```

**19. Registrar en una tabla de auditoría el historial de cambios de dirección de la tabla PACIENTE, guardando el ID del paciente, la dirección anterior, la dirección nueva y la fecha de la modificación.**
```sql
CREATE TABLE IF NOT EXISTS AUDIT_DIRECCION_PACIENTE (
    id_paciente INT,
    direccion_anterior VARCHAR(255),
    direccion_nueva VARCHAR(255),
    fecha_modificacion DATETIME
);

DELIMITER //
CREATE TRIGGER trg_audit_direccion_paciente
AFTER UPDATE ON PACIENTE
FOR EACH ROW
BEGIN
    IF OLD.direccion <> NEW.direccion THEN
        INSERT INTO AUDIT_DIRECCION_PACIENTE (id_paciente, direccion_anterior, direccion_nueva, fecha_modificacion)
        VALUES (NEW.id_paciente, OLD.direccion, NEW.direccion, NOW());
    END IF;
END //
DELIMITER ;
```

**20. Evitar registrar o actualizar el documento de identidad (ci) de un médico en la tabla MEDICO si la longitud de dicho valor es menor a 7 caracteres.**
```sql
DELIMITER //
CREATE TRIGGER trg_check_ci_medico_insert
BEFORE INSERT ON MEDICO
FOR EACH ROW
BEGIN
    IF CHAR_LENGTH(NEW.ci) < 7 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El documento de identidad (ci) debe tener al menos 7 caracteres.';
    END IF;
END //

CREATE TRIGGER trg_check_ci_medico_update
BEFORE UPDATE ON MEDICO
FOR EACH ROW
BEGIN
    IF CHAR_LENGTH(NEW.ci) < 7 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE TEXT = 'El documento de identidad (ci) debe tener al menos 7 caracteres.';
    END IF;
END //
DELIMITER ;
```