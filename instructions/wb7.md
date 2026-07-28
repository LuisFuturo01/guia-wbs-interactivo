# WORKBOOK 7: Programación procedural en SQL - TRANSACCIONES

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

## II. Parte Teórica sobre Transacciones

### Definición
Una transacción es una unidad lógica de trabajo que agrupa una o más instrucciones SQL para que se ejecuten como un conjunto indivisible. En MySQL (utilizando el motor InnoDB), una transacción comprende las operaciones SQL que ocurren desde que se inicia explícitamente -mediante `START TRANSACTION` o `BEGIN`- hasta que se confirma con `COMMIT` o se deshace con `ROLLBACK`. MySQL garantiza que estas transacciones cumplan estrictamente con las propiedades **ACID** (Atomicidad, Consistencia, Aislamiento y Durabilidad).

### Aplicación e Importancia
**¿Cuándo se aplica?**
- **Operaciones:** Cuando realizas un conjunto de instrucciones SQL donde es obligatorio que todas se ejecuten con éxito o que ninguna surta efecto (por ejemplo, al transferir dinero entre dos cuentas).
- **Garantía de integridad referencial:** Cuando necesitas actualizar o insertar información en múltiples tablas relacionadas al mismo tiempo y no puedes permitirte que unas se actualicen y otras no.
- **Control y recuperación ante fallos:** Cuando requieres la capacidad de revertir la base de datos a su estado previo (`ROLLBACK`) si ocurre un error en medio del proceso o falla la conexión.

**Importancia:**
Las transacciones son fundamentales porque previenen la corrupción e inconsistencia de la información. Aseguran que la base de datos pase siempre de un estado válido a otro igual de válido, protegiendo tus datos incluso ante fallos del sistema o accesos simultáneos de múltiples usuarios.

### Estructura y Sintaxis
- **Iniciar transacción:** `START TRANSACTION;` o `BEGIN;` (MySQL requiere iniciar de forma explícita).
- **Confirmar transacción:** `COMMIT;` (Guarda los cambios realizados permanentemente).
- **Deshacer transacción:** `ROLLBACK;` (Revierte todos los cambios).
- **Guardar punto intermedio:** `SAVEPOINT nombre_punto;` (Marca un punto para hacer rollback parcial).
- **Rollback parcial:** `ROLLBACK TO nombre_punto;` (Revierte hasta el punto guardado).

---

## II. Parte Práctica (Ejemplos Base)

*Trabajamos con el esquema de base de datos hospitalario:* **HOSPITAL, TELEFONO_HOSPITAL, MEDICO, PACIENTE, TRABAJA, ATIENDE, INTERNADO.**

### Ejemplo 1: Registrar la internación de un paciente en un hospital y confirmar
```sql
START TRANSACTION;
INSERT INTO Internado (id_Hospital, id_Paciente, fecha)
VALUES (1, 501, '2026-07-21');
COMMIT;
```
*Resultado:* Los datos se guardan permanentemente.

### Ejemplo 2: Asignar un médico a un hospital y revertir la asignación
```sql
START TRANSACTION;
INSERT INTO Trabaja (id_Hospital, id_Medico)
VALUES (3, 101);
ROLLBACK;
```
*Resultado:* La base de datos no sufre cambios porque se hace `ROLLBACK`.

### Ejemplo 3: Cambiar la dirección del paciente e internarlo en la misma operación
```sql
START TRANSACTION;
UPDATE PACIENTE
SET direccion = 'Av. Villazón 456'
WHERE id_Paciente = 501;
INSERT INTO Internado (id_Hospital, id_Paciente, fecha)
VALUES (2, 501, '2026-07-21');
COMMIT;
```

### Ejemplo 4: Registrar la atención de un médico, usar un punto de guardado y cancelar la internación posterior
```sql
START TRANSACTION;
INSERT INTO Atiende (id_Medico, id_Paciente, fecha)
VALUES (101, 501, '2026-07-21');
SAVEPOINT atencion_registrada;

INSERT INTO Internado (id_Hospital, id_Paciente, fecha)
VALUES (1, 501, '2026-07-21');
ROLLBACK TO atencion_registrada;
COMMIT;
```
*Resultado:* Se guarda la atención, pero la internación se descarta al volver al `SAVEPOINT`.

---

## III. Práctica (Ejercicios y Soluciones)

**1. Registrar un nuevo paciente y confirmar la transacción.**
```sql
START TRANSACTION;
INSERT INTO PACIENTE (id_paciente, nombre, direccion, telefono, ci) 
VALUES (21, 'Raúl Chávez', 'La Paz', '71100021','2000021');
COMMIT;
```
*Resultado:* Se inserta y confirma permanentemente la creación del nuevo paciente.

**2. Asignar un médico a un hospital y luego deshacer la asignación mediante ROLLBACK.**
```sql
START TRANSACTION;
INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES (16, 20);
ROLLBACK;
```
*Resultado:* No se aplica ningún cambio; el intento es revertido.

**3. Actualizar el teléfono de un paciente e inmediatamente registrar una atención médica en la misma transacción.**
```sql
START TRANSACTION;
UPDATE PACIENTE SET telefono = '71199999' WHERE id_paciente = 7;
INSERT INTO ATIENDE (id_paciente, id_medico, fecha) VALUES (7, 3, '2026-08-01');
COMMIT;
```

**4. Registrar una atención médica, crear un SAVEPOINT, internar posteriormente al paciente y luego volver al punto de guardado.**
```sql
START TRANSACTION;
INSERT INTO ATIENDE (id_paciente, id_medico, fecha) VALUES (8, 4, '2026-08-03');
SAVEPOINT punto_guardado;
INSERT INTO INTERNADO (id_Hospital, id_paciente, fecha) VALUES (16, 8, '2026-08-03'); 
ROLLBACK TO punto_guardado;
COMMIT;
```

**5. Registrar un nuevo hospital y agregar dos teléfonos asociados en una sola transacción.**
```sql
START TRANSACTION;
INSERT INTO HOSPITAL (id_Hospital, nombre, direccion) VALUES (21, 'Hospital Esperanza', 'Viacha');
INSERT INTO TELEFONO_HOSPITAL (id_Hospital, id_telefono, telefono) VALUES (21, 1, '2911001');
INSERT INTO TELEFONO_HOSPITAL (id_Hospital, id_telefono, telefono) VALUES (21, 2, '2911002');
COMMIT;
```

**6. Cambiar la especialidad de un médico y actualizar simultáneamente su dirección.**
```sql
START TRANSACTION;
UPDATE MEDICO SET especialidad = 'Medicina Interna' WHERE id_medico = 6;
UPDATE MEDICO SET direccion = 'Av. Costanera N°250' WHERE id_medico = 6;
COMMIT;
```

**7. Eliminar una asignación de un médico a un hospital únicamente si existe dicha relación.**
```sql
START TRANSACTION;
DELETE FROM TRABAJA WHERE id_Hospital = 1 AND id_medico = 4;
COMMIT;
```

**8. Registrar la internación de un paciente únicamente si el paciente existe.**
```sql
START TRANSACTION;
INSERT INTO INTERNADO (id_Hospital, id_paciente, fecha)
SELECT 18, 8, '2026-08-05' FROM PACIENTE 
WHERE id_paciente IN (SELECT id_paciente FROM PACIENTE WHERE id_paciente = 8);
COMMIT;
```

**9. Actualizar los datos de un hospital y registrar un punto de restauración antes de modificar sus teléfonos.**
```sql
START TRANSACTION;
UPDATE HOSPITAL SET direccion = 'Zona Central, La Paz' WHERE id_Hospital = 5;
SAVEPOINT punto_restauracion;
UPDATE TELEFONO_HOSPITAL SET telefono = '2211999' WHERE id_Hospital = 5 AND id_telefono = 1;
ROLLBACK TO punto_restauracion;
COMMIT;
```

**10. Eliminar un paciente únicamente si no posee registros de atención médica.**
```sql
START TRANSACTION;
DELETE FROM PACIENTE 
WHERE id_paciente = 21 AND id_paciente NOT IN (SELECT id_paciente FROM ATIENDE);
COMMIT;
```

**11. Registrar un nuevo médico y asignarlo inmediatamente a un hospital dentro de la misma transacción.**
```sql
START TRANSACTION;
INSERT INTO MEDICO (id_medico, nombre, direccion, telefono, ci, especialidad) 
VALUES (21, 'Roberto Aguilar', 'El Alto', '70100021', '1000021', 'Medicina General');
INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES (20, 21);
COMMIT;
```

**12. Corregir la fecha de una atención médica y asegurar que no existan inconsistencias mediante una transacción.**
```sql
START TRANSACTION;
UPDATE ATIENDE SET fecha = '2026-08-10' WHERE id_paciente = 5 AND id_medico = 5;
COMMIT;
```

**13. Registrar en una tabla de auditoría las modificaciones realizadas sobre la tabla MEDICO dentro de una transacción.**
```sql
-- Asumiendo que la tabla AUDITORIA_MEDICO ya existe
START TRANSACTION;
UPDATE MEDICO SET telefono = '70199999' WHERE id_medico = 8;
INSERT INTO AUDITORIA_MEDICO (id_medico, accion, fecha) VALUES (8, 'Actualización de teléfono', NOW());
COMMIT;
```

**14. Eliminar registros antiguos de internación utilizando una transacción con confirmación mediante COMMIT.**
```sql
START TRANSACTION;
DELETE FROM INTERNADO WHERE fecha < '2026-03-01';
COMMIT;
```

**15. Reasignar un médico desde un hospital hacia otro utilizando una única transacción.**
```sql
START TRANSACTION;
DELETE FROM TRABAJA WHERE id_Hospital = 1 AND id_medico = 2;
INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES (16, 2);
COMMIT;
```

**16. Actualizar el teléfono de un hospital y, si la modificación es incorrecta, restaurar únicamente ese cambio utilizando SAVEPOINT y ROLLBACK TO.**
```sql
START TRANSACTION;
SAVEPOINT telefono_original;
UPDATE TELEFONO_HOSPITAL SET telefono = '2999999' WHERE id_Hospital = 9 AND id_telefono = 1;
ROLLBACK TO telefono_original;
COMMIT;
```

**17. Registrar un nuevo paciente e internarlo inmediatamente en un hospital dentro de la misma transacción.**
```sql
START TRANSACTION;
INSERT INTO PACIENTE (id_paciente, nombre, direccion, telefono, ci) 
VALUES (22, 'Luis Aguilar', 'Viacha', '71100022', '2000022');
INSERT INTO INTERNADO (id_Hospital, id_paciente, fecha) VALUES (18, 22, '2026-08-12');
COMMIT;
```

**18. Realizar una transacción que detecte un error y ejecute ROLLBACK.**
```sql
START TRANSACTION;
INSERT INTO PACIENTE (id_paciente, nombre, direccion, telefono, ci) 
VALUES (23, 'María Flores', 'La Paz', '71100023', '2000023');
ROLLBACK;
```

**19. Proteger la integridad referencial eliminando un médico únicamente si no atiende pacientes ni trabaja en ningún hospital.**
```sql
START TRANSACTION;
DELETE FROM MEDICO 
WHERE id_medico = 21 
AND id_medico NOT IN (SELECT id_medico FROM TRABAJA) 
AND id_medico NOT IN (SELECT id_medico FROM ATIENDE);
COMMIT;
```

**20. Combinar inserciones, actualizaciones y eliminación de relaciones dentro de una sola transacción utilizando SAVEPOINT y ROLLBACK TO.**
```sql
START TRANSACTION;
INSERT INTO PACIENTE (id_paciente, nombre, direccion, telefono, ci) 
VALUES (24, 'José Mendoza', 'Oruro', '71100024', '2000024');
SAVEPOINT punto1;

UPDATE PACIENTE SET telefono = '71188888' WHERE id_paciente = 24;
DELETE FROM TRABAJA WHERE id_Hospital = 15 AND id_medico = 2;

ROLLBACK TO punto1;
COMMIT;
```