# WORKBOOK 6: Programación procedural en SQL - CURSORES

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

## II. Parte Teórica sobre Cursores

### Definición
Un cursor es un mecanismo del SQL procedural en MySQL que permite recorrer **fila por fila** el resultado de una consulta `SELECT`. Es una estructura de control que permite a un procedimiento almacenado o función recuperar y procesar de forma individual los datos devueltos por una consulta, especialmente cuando esta devuelve más de una fila.

### Aplicación e Importancia
**¿Cuándo se aplica?**
- Se desea iterar individualmente sobre un conjunto de registros dentro de un procedimiento almacenado.
- Se requiere ejecutar bloques de código específicos (IF, CASE) o cálculos complejos por cada fila recuperada.
- Se debe evaluar la información registro a registro para tomar decisiones lógicas, alimentar tablas temporales, generar reportes o realizar inserciones/actualizaciones en cascada.

**Importancia:**
- Permite mayor control y personalización en el manejo de datos.
- Es útil para generar salidas dinámicas, validar registros individualmente y manejar lógica de negocio detallada.

### Estructura de un cursor en MySQL
```sql
DELIMITER $$
CREATE PROCEDURE ejemplo_cursor()
BEGIN
    DECLARE variable1 tipo;
    
    -- 1. Definición del cursor
    DECLARE nombre_cursor CURSOR FOR
        SELECT campo1, campo2 FROM tabla WHERE condicion;
        
    -- 2. Declaración del manejador de fin (NOT FOUND)
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_fin = TRUE;
    
    -- 3. Abrir cursor
    OPEN nombre_cursor;
    
    -- 4. Bucle
    mi_bucle: LOOP
        -- Extraer fila
        FETCH nombre_cursor INTO variable1, variable2;
        
        -- Condición de salida
        IF v_fin THEN
            LEAVE mi_bucle;
        END IF;
        
        -- Lógica a aplicar
        SELECT CONCAT (variable1, ' ', variable2);
    END LOOP mi_bucle;
    
    -- 5. Cerrar cursor
    CLOSE nombre_cursor;
END$$
DELIMITER ;
```
*Nota:* En MySQL no existe el atributo `%NOTFOUND` de Oracle, por lo que se debe usar `DECLARE CONTINUE HANDLER FOR NOT FOUND`. Tampoco soporta tipo `ROWTYPE` ni bucle cursor `FOR` automático.

---

## II. Parte Práctica (Ejemplos Base)

*Trabajamos con el esquema de base de datos hospitalario:* **HOSPITAL, TELEFONO_HOSPITAL, MEDICO, PACIENTE, TRABAJA, ATIENDE, INTERNADO.**

### Ejemplo 1: Mostrar el nombre y dirección de todos los hospitales registrados
```sql
DROP PROCEDURE IF EXISTS ej_teoria_1;
DELIMITER //
CREATE PROCEDURE ej_teoria_1 ()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_direccion VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_hospitales CURSOR FOR
        SELECT nombre, direccion FROM HOSPITAL;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    CREATE TEMPORARY TABLE IF NOT EXISTS temp_hospitales (salida VARCHAR(255));
    TRUNCATE TABLE temp_hospitales; -- Limpiamos ejecuciones anteriores
    
    OPEN c_hospitales;
    bucle: LOOP
        FETCH c_hospitales INTO v_nombre, v_direccion;
        IF fin = 1 THEN LEAVE bucle; END IF;
        
        INSERT INTO temp_hospitales (salida)
        VALUES (CONCAT('Hospital: ', v_nombre, ' - Dir: ', v_direccion));
    END LOOP bucle;
    CLOSE c_hospitales;
    
    SELECT * FROM temp_hospitales;
END //
DELIMITER ;
```

### Ejemplo 2: Listar las distintas especialidades únicas de los médicos
```sql
DELIMITER //
CREATE PROCEDURE ej_teoria_2()
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_especialidades CURSOR FOR
        SELECT DISTINCT especialidad FROM MEDICO;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    CREATE TEMPORARY TABLE IF NOT EXISTS temp_especialidades (salida VARCHAR(255));
    TRUNCATE TABLE temp_especialidades;
    
    OPEN c_especialidades;
    bucle: LOOP
        FETCH c_especialidades INTO v_especialidad;
        IF fin = 1 THEN LEAVE bucle; END IF;
        
        INSERT INTO temp_especialidades (salida)
        VALUES (CONCAT('Especialidad registrada: ', v_especialidad));
    END LOOP bucle;
    CLOSE c_especialidades;
    
    SELECT * FROM temp_especialidades;
END //
DELIMITER ;
```

### Ejemplo 3: Mostrar los nombres de los pacientes que residen en 'El Alto'
```sql
DELIMITER //
CREATE PROCEDURE ej_teoria_3()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_pacientes_alto CURSOR FOR
        SELECT nombre FROM PACIENTE WHERE direccion = 'El Alto';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_pacientes_alto;
    bucle: LOOP
        FETCH c_pacientes_alto INTO v_nombre;
        IF fin = 1 THEN LEAVE bucle; END IF;
        
        SELECT CONCAT('Paciente en El Alto: ', v_nombre) AS salida;
    END LOOP bucle;
    CLOSE c_pacientes_alto;
END //
DELIMITER ;
```

### Ejemplo 4: Listar los números de teléfono que pertenecen al hospital con ID 1
```sql
DROP PROCEDURE IF EXISTS ej_teoria_4;
DELIMITER //
CREATE PROCEDURE ej_teoria_4()
BEGIN
    DECLARE v_telefono VARCHAR(20);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_telefonos CURSOR FOR
        SELECT telefono FROM TELEFONO_HOSPITAL WHERE id_Hospital = 1;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    CREATE TEMPORARY TABLE IF NOT EXISTS temp_telefonos (salida VARCHAR(255));
    TRUNCATE TABLE temp_telefonos;
    
    OPEN c_telefonos;
    bucle: LOOP
        FETCH c_telefonos INTO v_telefono;
        IF fin = 1 THEN LEAVE bucle; END IF;
        
        INSERT INTO temp_telefonos (salida)
        VALUES (CONCAT('Teléfono del Hospital Obrero: ', v_telefono));
    END LOOP bucle;
    CLOSE c_telefonos;
    
    SELECT * FROM temp_telefonos;
END //
DELIMITER ;
```

---

## III. Práctica (Ejercicios y Soluciones)

**1. Mostrar el nombre y teléfono de todos los médicos de la especialidad 'Cardiología'.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio1()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_telefono VARCHAR(20);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos CURSOR FOR
        SELECT nombre, telefono FROM MEDICO WHERE especialidad = 'Cardiología';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos;
    bucle: LOOP
        FETCH c_medicos INTO v_nombre, v_telefono;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Médico: ', v_nombre, ' - Tel: ', v_telefono) AS salida;
    END LOOP bucle;
    CLOSE c_medicos;
END //
DELIMITER ;
```

**2. Listar los nombres de los pacientes internados en un hospital específico a partir de su ID.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio2()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_internados CURSOR FOR
        SELECT P.nombre FROM PACIENTE P
        JOIN INTERNADO I ON P.id_Paciente = I.id_Paciente
        WHERE I.id_Hospital = 1;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_internados;
    bucle: LOOP
        FETCH c_internados INTO v_nombre;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente Internado: ', v_nombre) AS salida;
    END LOOP bucle;
    CLOSE c_internados;
END //
DELIMITER ;
```

**3. Listar los médicos que trabajan en el hospital con ID 2.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio3()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_especialidad VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos_hosp CURSOR FOR
        SELECT M.nombre, M.especialidad FROM MEDICO M
        JOIN TRABAJA T ON M.id_Medico = T.id_Medico
        WHERE T.id_Hospital = 2;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos_hosp;
    bucle: LOOP
        FETCH c_medicos_hosp INTO v_nombre, v_especialidad;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Médico: ', v_nombre, ' - Especialidad: ', v_especialidad) AS salida;
    END LOOP bucle;
    CLOSE c_medicos_hosp;
END //
DELIMITER ;
```

**4. Mostrar las atenciones médicas realizadas en una fecha determinada.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio4()
BEGIN
    DECLARE v_medico VARCHAR(100);
    DECLARE v_paciente VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_atenciones CURSOR FOR
        SELECT M.nombre, P.nombre FROM ATIENDE A
        JOIN MEDICO M ON A.id_Medico = M.id_Medico
        JOIN PACIENTE P ON A.id_Paciente = P.id_Paciente
        WHERE A.fecha = '2026-05-10';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_atenciones;
    bucle: LOOP
        FETCH c_atenciones INTO v_medico, v_paciente;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Doctor: ', v_medico, ' atendió a: ', v_paciente) AS salida;
    END LOOP bucle;
    CLOSE c_atenciones;
END //
DELIMITER ;
```

**5. Listar el nombre y C.I. de todos los pacientes registrados.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio5()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_ci VARCHAR(20);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_pacientes CURSOR FOR SELECT nombre, ci FROM PACIENTE;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_pacientes;
    bucle: LOOP
        FETCH c_pacientes INTO v_nombre, v_ci;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente: ', v_nombre, ' - CI: ', v_ci) AS salida;
    END LOOP bucle;
    CLOSE c_pacientes;
END //
DELIMITER ;
```

**6. Mostrar los nombres de los hospitales en los que trabaja un médico específico según su número de C.I.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio6()
BEGIN
    DECLARE v_hospital VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_hosp_medico CURSOR FOR
        SELECT H.nombre FROM HOSPITAL H
        JOIN TRABAJA T ON H.id_Hospital = T.id_Hospital
        JOIN MEDICO M ON T.id_Medico = M.id_Medico
        WHERE M.ci = '6543210';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_hosp_medico;
    bucle: LOOP
        FETCH c_hosp_medico INTO v_hospital;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Hospital: ', v_hospital) AS salida;
    END LOOP bucle;
    CLOSE c_hosp_medico;
END //
DELIMITER ;
```

**7. Listar los médicos que han atendido a más de 3 pacientes.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio7()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_total INT;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos_top CURSOR FOR
        SELECT M.nombre, COUNT(A.id_Paciente) FROM MEDICO M
        JOIN ATIENDE A ON M.id_Medico = A.id_Medico
        GROUP BY M.id_Medico, M.nombre
        HAVING COUNT(A.id_Paciente) > 3;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos_top;
    bucle: LOOP
        FETCH c_medicos_top INTO v_nombre, v_total;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Médico: ', v_nombre, ' - Atenciones: ', v_total) AS salida;
    END LOOP bucle;
    CLOSE c_medicos_top;
END //
DELIMITER ;
```

**8. Mostrar los pacientes que estuvieron internados en una fecha posterior al '01/01/2026'.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio8()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_fecha DATE;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_internados_recientes CURSOR FOR
        SELECT P.nombre, I.fecha FROM PACIENTE P
        JOIN INTERNADO I ON P.id_Paciente = I.id_Paciente
        WHERE I.fecha > '2026-01-01';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_internados_recientes;
    bucle: LOOP
        FETCH c_internados_recientes INTO v_nombre, v_fecha;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente: ', v_nombre, ' - Fecha: ', DATE_FORMAT(v_fecha, '%d/%m/%Y')) AS salida;
    END LOOP bucle;
    CLOSE c_internados_recientes;
END //
DELIMITER ;
```

**9. Listar los médicos que no trabajan en ningún hospital registrado.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio9()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos_libres CURSOR FOR
        SELECT nombre FROM MEDICO
        WHERE id_Medico NOT IN (SELECT id_Medico FROM TRABAJA);
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos_libres;
    bucle: LOOP
        FETCH c_medicos_libres INTO v_nombre;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Médico sin asignación: ', v_nombre) AS salida;
    END LOOP bucle;
    CLOSE c_medicos_libres;
END //
DELIMITER ;
```

**10. Listar los pacientes que no han registrado ninguna atención médica.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio10()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_pacientes_sin_atencion CURSOR FOR
        SELECT nombre FROM PACIENTE
        WHERE id_Paciente NOT IN (SELECT id_Paciente FROM ATIENDE);
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_pacientes_sin_atencion;
    bucle: LOOP
        FETCH c_pacientes_sin_atencion INTO v_nombre;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente sin atención: ', v_nombre) AS salida;
    END LOOP bucle;
    CLOSE c_pacientes_sin_atencion;
END //
DELIMITER ;
```

**11. Mostrar la cantidad de médicos agrupados por cada especialidad.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio11()
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    DECLARE v_total INT;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_especialidades CURSOR FOR
        SELECT especialidad, COUNT(*) FROM MEDICO GROUP BY especialidad;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_especialidades;
    bucle: LOOP
        FETCH c_especialidades INTO v_especialidad, v_total;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Especialidad: ', v_especialidad, ' - Cantidad: ', v_total) AS salida;
    END LOOP bucle;
    CLOSE c_especialidades;
END //
DELIMITER ;
```

**12. Listar los hospitales y la cantidad total de pacientes que tienen internados.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio12()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_total INT;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_hosp_internos CURSOR FOR
        SELECT H.nombre, COUNT(I.id_Paciente) FROM HOSPITAL H
        LEFT JOIN INTERNADO I ON H.id_Hospital = I.id_Hospital
        GROUP BY H.id_Hospital, H.nombre;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_hosp_internos;
    bucle: LOOP
        FETCH c_hosp_internos INTO v_nombre, v_total;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Hospital: ', v_nombre, ' - Total Internados: ', v_total) AS salida;
    END LOOP bucle;
    CLOSE c_hosp_internos;
END //
DELIMITER ;
```

**13. Mostrar el nombre y teléfono de los hospitales ubicados en la zona 'Miraflores'.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio13()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_telefono VARCHAR(20);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_hospitales CURSOR FOR
        SELECT nombre, telefono FROM HOSPITAL WHERE direccion LIKE 'Miraflores%';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_hospitales;
    bucle: LOOP
        FETCH c_hospitales INTO v_nombre, v_telefono;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Hospital: ', v_nombre, ' - Teléfono: ', v_telefono) AS salida;
    END LOOP bucle;
    CLOSE c_hospitales;
END //
DELIMITER ;
```

**14. Mostrar todos los pacientes atendidos por un médico específico mediante su ID.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio14()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_fecha DATE;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_atendidos_por_medico CURSOR FOR
        SELECT P.nombre, A.fecha FROM PACIENTE P
        JOIN ATIENDE A ON P.id_Paciente = A.id_Paciente
        WHERE A.id_Medico = 5;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_atendidos_por_medico;
    bucle: LOOP
        FETCH c_atendidos_por_medico INTO v_nombre, v_fecha;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente: ', v_nombre, ' - Atendido el: ', DATE_FORMAT(v_fecha, '%d/%m/%Y')) AS salida;
    END LOOP bucle;
    CLOSE c_atendidos_por_medico;
END //
DELIMITER ;
```

**15. Listar los médicos cuyo nombre comienza con la letra 'J'.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio15()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_especialidad VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos_j CURSOR FOR
        SELECT nombre, especialidad FROM MEDICO WHERE nombre LIKE 'J%';
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos_j;
    bucle: LOOP
        FETCH c_medicos_j INTO v_nombre, v_especialidad;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Doctor: ', v_nombre, ' (', v_especialidad, ')') AS salida;
    END LOOP bucle;
    CLOSE c_medicos_j;
END //
DELIMITER ;
```

**16. Mostrar los pacientes que hayan estado internados y que también hayan recibido atención médica.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio16()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_pacientes_ambos CURSOR FOR
        SELECT DISTINCT P.nombre FROM PACIENTE P
        JOIN INTERNADO I ON P.id_Paciente = I.id_Paciente
        JOIN ATIENDE A ON P.id_Paciente = A.id_Paciente;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_pacientes_ambos;
    bucle: LOOP
        FETCH c_pacientes_ambos INTO v_nombre;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente Completo: ', v_nombre) AS salida;
    END LOOP bucle;
    CLOSE c_pacientes_ambos;
END //
DELIMITER ;
```

**17. Listar el número total de médicos que trabajan en cada hospital.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio17()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_cantidad INT;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_conteo_medicos CURSOR FOR
        SELECT H.nombre, COUNT(T.id_Medico) FROM HOSPITAL H
        JOIN TRABAJA T ON H.id_Hospital = T.id_Hospital
        GROUP BY H.id_Hospital, H.nombre;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_conteo_medicos;
    bucle: LOOP
        FETCH c_conteo_medicos INTO v_nombre, v_cantidad;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Hospital: ', v_nombre, ' - Cantidad Médicos: ', v_cantidad) AS salida;
    END LOOP bucle;
    CLOSE c_conteo_medicos;
END //
DELIMITER ;
```

**18. Mostrar los registros de internación ordenados descendentemente por fecha.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio18()
BEGIN
    DECLARE v_hospital VARCHAR(100);
    DECLARE v_paciente VARCHAR(100);
    DECLARE v_fecha DATE;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_internados_ord CURSOR FOR
        SELECT H.nombre, P.nombre, I.fecha FROM INTERNADO I
        JOIN HOSPITAL H ON I.id_Hospital = H.id_Hospital
        JOIN PACIENTE P ON I.id_Paciente = P.id_Paciente
        ORDER BY I.fecha DESC;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_internados_ord;
    bucle: LOOP
        FETCH c_internados_ord INTO v_hospital, v_paciente, v_fecha;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Fecha: ', DATE_FORMAT(v_fecha, '%d/%m/%Y'), ' - Hosp: ', v_hospital, ' - Paciente: ', v_paciente) AS salida;
    END LOOP bucle;
    CLOSE c_internados_ord;
END //
DELIMITER ;
```

**19. Listar los médicos que trabajan en más de un hospital.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio19()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_num_hosp INT;
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_medicos_multihosp CURSOR FOR
        SELECT M.nombre, COUNT(T.id_Hospital) FROM MEDICO M
        JOIN TRABAJA T ON M.id_Medico = T.id_Medico
        GROUP BY M.id_Medico, M.nombre
        HAVING COUNT(T.id_Hospital) > 1;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_medicos_multihosp;
    bucle: LOOP
        FETCH c_medicos_multihosp INTO v_nombre, v_num_hosp;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Médico: ', v_nombre, ' trabaja en ', v_num_hosp, ' hospitales') AS salida;
    END LOOP bucle;
    CLOSE c_medicos_multihosp;
END //
DELIMITER ;
```

**20. Mostrar los datos completos de los pacientes cuyo número de teléfono sea nulo o no esté registrado.**
```sql
DELIMITER //
CREATE PROCEDURE sp_ejercicio20()
BEGIN
    DECLARE v_nombre VARCHAR(100);
    DECLARE v_ci VARCHAR(20);
    DECLARE v_dir VARCHAR(150);
    DECLARE fin INT DEFAULT 0;
    
    DECLARE c_pacientes_sin_tel CURSOR FOR
        SELECT nombre, ci, direccion FROM PACIENTE
        WHERE telefono IS NULL;
        
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN c_pacientes_sin_tel;
    bucle: LOOP
        FETCH c_pacientes_sin_tel INTO v_nombre, v_ci, v_dir;
        IF fin = 1 THEN LEAVE bucle; END IF;
        SELECT CONCAT('Paciente sin teléfono: ', v_nombre, ' - CI: ', v_ci, ' - Dir: ', v_dir) AS salida;
    END LOOP bucle;
    CLOSE c_pacientes_sin_tel;
END //
DELIMITER ;
```