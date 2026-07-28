import type { WorkbookData } from '../types/workbook';

export const WORKBOOKS_DATA: WorkbookData[] = [
  {
    id: 1,
    slug: 'wb1-instalacion-mysql',
    title: 'Workbook 1: Instalación de MySQL',
    badgeText: 'WB1 • Setup & XAMPP',
    iconName: 'Server',
    description: 'Aprende los fundamentos del Sistema de Gestión de Bases de Datos MySQL 8.0, prerrequisitos, arquitectura e instalación con XAMPP y phpMyAdmin.',
    category: 'Administración',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Arquitectura y Prerrequisitos de MySQL 8.0',
        content: [
          'MySQL es uno de los SGBD relacionales (RDBMS) más populares del mundo, caracterizado por su alto rendimiento, seguridad y soporte para transacciones ACID con el motor InnoDB.',
          'En el entorno local de laboratorio se utiliza la suite XAMPP que integra Apache, MariaDB/MySQL y phpMyAdmin.'
        ],
        keyPoints: [
          'Sistema Operativo: Windows 10/11 (64-bit).',
          'Permisos de Administrador para habilitar servicios de red.',
          'Puerto por defecto de MySQL: 3306 (Asegurarse de que no esté ocupado por otros servicios como Skype o PostgreSQL).',
          'Panel de Control de XAMPP para iniciar/detener servicios.'
        ],
        tables: {
          headers: ['Componente', 'Descripción', 'Puerto / Ruta Standard'],
          rows: [
            ['Apache Web Server', 'Servidor HTTP para ejecutar phpMyAdmin', 'Puerto 80 / 443'],
            ['MySQL Database', 'Servidor de base de datos relacional', 'Puerto 3306'],
            ['phpMyAdmin', 'Interfaz web de administración gráfica', 'http://localhost/phpmyadmin/']
          ]
        }
      },
      {
        title: '2. Pasos de Instalación y Verificación',
        content: [
          '1. Descargar el paquete de instalación oficial de XAMPP desde Apache Friends.',
          '2. Ejecutar el instalador como Administrador y seleccionar los componentes Apache, MySQL y phpMyAdmin.',
          '3. Definir la ruta de instalación (ejemplo: C:\\xampp o D:\\xampp).',
          '4. Abrir el XAMPP Control Panel y hacer clic en Start junto a Apache y MySQL.',
          '5. Abrir el navegador e ingresar a http://localhost/phpmyadmin/ para verificar el acceso.'
        ],
        syntax: '-- Verificación de versión mediante consola SQL\nSELECT VERSION(), CURRENT_USER(), NOW();',
        codeExample: `SELECT 
    VERSION() AS version_mysql,
    USER() AS usuario_actual,
    DATABASE() AS base_datos_activa;`
      }
    ],
    exercises: [
      {
        id: 'wb1-ex1',
        title: 'Creación de Base de Datos inicial en phpMyAdmin',
        description: 'Crea una base de datos nombrada `wb_hospital` con el cotejamiento `utf8mb4_general_ci` adecuado para caracteres internacionales.',
        difficulty: 'Fácil',
        initialQuery: 'CREATE DATABASE IF NOT EXISTS wb_hospital CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;',
        solutionQuery: 'CREATE DATABASE IF NOT EXISTS wb_hospital CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;\nSHOW DATABASES;',
        expectedResultNote: 'Debe mostrar la confirmación de la creación de la BD y listarla en SHOW DATABASES.'
      }
    ]
  },
  {
    id: 2,
    slug: 'wb2-import-export',
    title: 'Workbook 2: Importación y Exportación',
    badgeText: 'WB2 • Respaldo SQL',
    iconName: 'DatabaseBackup',
    description: 'Técnicas de respaldo (Dump SQL), migración de esquemas y restauración de datos a través de la interfaz phpMyAdmin y línea de comandos.',
    category: 'Administración',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Exportación de Bases de Datos (Backup / DDL + DML)',
        content: [
          'La exportación genera un archivo script con extensión .sql que contiene la estructura (instrucciones CREATE TABLE) y los datos (instrucciones INSERT INTO).',
          'Permite preservar la integridad de la base de datos antes de realizar cambios estructurales profundos.'
        ],
        keyPoints: [
          'Método Rápido: Exporta todas las tablas en formato SQL estándar.',
          'Método Personalizado: Permite elegir tablas específicas, agregar DROP TABLE IF EXISTS y personalizar el conjunto de caracteres.',
          'Es indispensable deshabilitar temporalmente la verificación de llaves foráneas en dumps extensos.'
        ]
      },
      {
        title: '2. Importación y Restauración',
        content: [
          'La importación lee el script SQL y ejecuta secuencialmente todas las consultas para regenerar las tablas y poblar las filas.',
          'Si la base de datos de destino no existe, debe crearse previamente o incluir la sentencia CREATE DATABASE al inicio del archivo.'
        ],
        syntax: '# Exportar desde consola de comandos (mysqldump)\nmysqldump -u root -p wb_hospital > backup_hospital.sql\n\n# Importar desde consola de comandos (mysql)\nmysql -u root -p wb_hospital < backup_hospital.sql',
        codeExample: `-- Ajuste de verificación de claves foráneas durante la restauración
SET FOREIGN_KEY_CHECKS = 0;
-- Ejecución del script de restauración aquí...
SET FOREIGN_KEY_CHECKS = 1;`
      }
    ],
    exercises: [
      {
        id: 'wb2-ex1',
        title: 'Script de Respaldo de Tablas del Sistema',
        description: 'Simula el procedimiento para verificar el estado de las tablas antes de generar una exportación de respaldo.',
        difficulty: 'Fácil',
        initialQuery: 'SHOW TABLES;',
        solutionQuery: 'SHOW TABLES;\nSELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE();',
        expectedResultNote: 'Retorna la lista completa de tablas activas en el esquema seleccionado.'
      }
    ]
  },
  {
    id: 3,
    slug: 'wb3-ddl-dml',
    title: 'Workbook 3: DDL y DML en MySQL',
    badgeText: 'WB3 • Tablas y Datos',
    iconName: 'Table',
    description: 'Definición de Esquemas (CREATE, ALTER, DROP, TRUNCATE) y Manipulación de Datos (INSERT, UPDATE, DELETE, SELECT) con modelo de Hospital.',
    category: 'Modelado & DDL',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Lenguaje de Definición de Datos (DDL)',
        content: [
          'El DDL permite crear, alterar y eliminar la estructura de la base de datos y sus restricciones (Constraints).',
          'Restricciones soportadas: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.'
        ],
        tables: {
          headers: ['Comando DDL', 'Propósito', 'Ejemplo'],
          rows: [
            ['CREATE TABLE', 'Crea una nueva tabla con tipos de datos y llaves', 'CREATE TABLE MEDICO (id INT PRIMARY KEY...);'],
            ['ALTER TABLE', 'Agrega, modifica o elimina columnas o llaves', 'ALTER TABLE MEDICO ADD email VARCHAR(100);'],
            ['DROP TABLE', 'Elimina permanentemente una tabla y su contenido', 'DROP TABLE IF EXISTS TEMPORAL;'],
            ['TRUNCATE TABLE', 'Elimina todas las filas reiniciando autoincrementales', 'TRUNCATE TABLE BITACORA;']
          ]
        }
      },
      {
        title: '2. Lenguaje de Manipulación de Datos (DML)',
        content: [
          'DML se encarga de gestionar la información dentro de las tablas existentes.',
          'Comandos principales: INSERT (crear filas), UPDATE (modificar datos con cláusula WHERE), DELETE (eliminar registros con WHERE).'
        ],
        syntax: 'INSERT INTO MEDICO (nombre, especialidad, telefono) VALUES (\'Dr. Juan Pérez\', \'Cardiología\', \'77712345\');\n\nUPDATE MEDICO SET telefono = \'77799999\' WHERE id_medico = 1;\n\nDELETE FROM MEDICO WHERE id_medico = 5;',
        codeExample: `-- Modelo de Sistema Hospitalario
CREATE TABLE HOSPITAL (
    id_hospital INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150)
);

CREATE TABLE MEDICO (
    id_medico INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especialidad VARCHAR(80),
    telefono VARCHAR(15)
);`
      }
    ],
    exercises: [
      {
        id: 'wb3-ex1',
        title: 'Consulta de Médicos y Especialidades',
        description: 'Escribe una consulta DML para listar todos los médicos ordenados alfabéticamente por su especialidad.',
        difficulty: 'Fácil',
        initialQuery: 'SELECT id_medico, nombre, especialidad, telefono FROM MEDICO ORDER BY especialidad ASC;',
        solutionQuery: 'SELECT id_medico, nombre, especialidad, telefono FROM MEDICO ORDER BY especialidad ASC;',
        expectedResultNote: 'Retorna la lista de médicos agrupada/ordenada por especialidad.',
        targetTable: 'MEDICO'
      },
      {
        id: 'wb3-ex2',
        title: 'Inserción de Nuevo Registro con Constraint',
        description: 'Inserta un nuevo registro en la tabla PACIENTE asegurando cumplir las restricciones NOT NULL.',
        difficulty: 'Intermedio',
        initialQuery: 'INSERT INTO PACIENTE (nombre, ci, direccion, telefono) VALUES (\'Carlos Mamani\', \'8839201\', \'Av. 16 de Julio #400\', \'71234567\');',
        solutionQuery: 'INSERT INTO PACIENTE (nombre, ci, direccion, telefono) VALUES (\'Carlos Mamani\', \'8839201\', \'Av. 16 de Julio #400\', \'71234567\');\nSELECT * FROM PACIENTE WHERE ci = \'8839201\';',
        expectedResultNote: 'Muestra 1 fila afectada e insertada en la tabla PACIENTE.',
        targetTable: 'PACIENTE'
      }
    ]
  },
  {
    id: 4,
    slug: 'wb4-programacion-procedural-funciones',
    title: 'Workbook 4: Programación Procedural - Funciones',
    badgeText: 'WB4 • Stored Functions',
    iconName: 'Code2',
    description: 'Construcción de Funciones Almacenadas (STORED FUNCTIONS), sintaxis DELIMITER, RETURNS, DETERMINISTIC y declaración de variables.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Concepto y Reglas de las Funciones Almacenadas',
        content: [
          'Una Función Almacenada es una rutina codificada en lenguaje SQL procedural que acepta parámetros de entrada (IN) y OBLIGATORIAMENTE retorna un valor escalar mediante la cláusula RETURN.',
          'Pueden invocarse directamente dentro de sentencias SELECT, WHERE y HAVING.'
        ],
        keyPoints: [
          'Cambio de Delimitador: Se utiliza DELIMITER $$ para evitar que el compilador interprete los punto y coma (;) internos.',
          'DETERMINISTIC / READS SQL DATA: Cláusulas obligatorias en MySQL 8 para indicar la naturaleza del resultado de la función.',
          'Variables locales: Se declaran con DECLARE variable TIPO DEFAULT valor;'
        ]
      },
      {
        title: '2. Sintaxis y Ejemplo Estructurado',
        content: [
          'Las funciones permiten encapsular cálculos complejos o búsquedas frecuentes.'
        ],
        syntax: 'DELIMITER $$\nCREATE FUNCTION fn_obtener_nombre_hospital(p_id INT)\nRETURNS VARCHAR(100)\nDETERMINISTIC\nREADS SQL DATA\nBEGIN\n    DECLARE v_nombre VARCHAR(100);\n    SELECT nombre INTO v_nombre FROM HOSPITAL WHERE id_hospital = p_id LIMIT 1;\n    RETURN IFNULL(v_nombre, \'No Encontrado\');\nEND $$\nDELIMITER ;',
        codeExample: `-- Invocación de la función dentro de una consulta SQL
SELECT id_hospital, fn_obtener_nombre_hospital(id_hospital) AS hospital_nombre 
FROM HOSPITAL;`
      }
    ],
    exercises: [
      {
        id: 'wb4-ex1',
        title: 'Función: Conteo de Médicos por Hospital',
        description: 'Crea una función `fn_contar_medicos_hospital(p_id_hospital INT)` que retorne el total de médicos asignados a dicho hospital.',
        difficulty: 'Intermedio',
        initialQuery: `DELIMITER $$
CREATE FUNCTION fn_contar_medicos_hospital(p_id INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_total INT DEFAULT 0;
    SELECT COUNT(*) INTO v_total FROM TRABAJA WHERE id_hospital = p_id;
    RETURN v_total;
END $$
DELIMITER ;

SELECT fn_contar_medicos_hospital(1) AS total_medicos;`,
        solutionQuery: `SELECT fn_contar_medicos_hospital(1) AS total_medicos;`,
        expectedResultNote: 'Retorna un valor numérico escalar indicando el número de médicos.'
      }
    ]
  },
  {
    id: 5,
    slug: 'wb5-procedimientos-almacenados',
    title: 'Workbook 5: Procedimientos Almacenados',
    badgeText: 'WB5 • Stored Procedures',
    iconName: 'Cpu',
    description: 'Creación de Stored Procedures, parámetros IN, OUT, INOUT, control de flujo (IF, CASE) y manejo de excepciones con DECLARE EXIT HANDLER.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Parámetros y Control en Procedimientos',
        content: [
          'A diferencia de las funciones, los procedimientos almacenados (STORED PROCEDURES) se invocan con la sentencia CALL y pueden retornar múltiples conjuntos de datos o valores mediante parámetros OUT e INOUT.',
          'Son ideales para encapsular lógica de negocio compleja, auditorías y transacciones.'
        ],
        tables: {
          headers: ['Tipo de Parámetro', 'Dirección', 'Descripción'],
          rows: [
            ['IN', 'Entrada (Default)', 'Pasa un valor al procedimiento. No puede modificarse hacia el exterior.'],
            ['OUT', 'Salida', 'Devuelve un valor calculado hacia la variable del llamador.'],
            ['INOUT', 'Entrada y Salida', 'Recibe un valor inicial, lo modifica dentro de la rutina y devuelve el nuevo estado.']
          ]
        }
      },
      {
        title: '2. Manejo de Excepciones y Simulación de Consola',
        content: [
          'En MySQL no existe DBMS_OUTPUT como en Oracle, por lo que las salidas en consola se proyectan mediante consultas SELECT \'Mensaje\' AS Resultado;.',
          'Las excepciones se capturan con DECLARE EXIT HANDLER FOR SQLEXCEPTION.'
        ],
        syntax: 'DELIMITER $$\nCREATE PROCEDURE sp_registrar_internacion(\n    IN p_id_paciente INT,\n    IN p_id_hospital INT,\n    OUT p_codigo_respuesta INT\n)\nBEGIN\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    BEGIN\n        SET p_codigo_respuesta = -1; -- Error\n        ROLLBACK;\n    END;\n    \n    START TRANSACTION;\n    INSERT INTO INTERNADO (id_paciente, id_hospital, fecha_ingreso) \n    VALUES (p_id_paciente, p_id_hospital, NOW());\n    SET p_codigo_respuesta = 1; -- Éxito\n    COMMIT;\nEND $$\nDELIMITER ;',
        codeExample: `-- Invocación del procedimiento almacenado
CALL sp_registrar_internacion(1, 2, @resultado);
SELECT @resultado AS codigo_respuesta;`
      }
    ],
    exercises: [
      {
        id: 'wb5-ex1',
        title: 'Procedimiento de Enmascaramiento de Datos de Médicos',
        description: 'Crea e invoca un procedimiento `sp_obtener_medico_enmascarado` que retorne el teléfono oculto parcialmente por privacidad.',
        difficulty: 'Avanzado',
        initialQuery: `DELIMITER $$
CREATE PROCEDURE sp_obtener_medico_enmascarado(IN p_id INT)
BEGIN
    SELECT 
        id_medico,
        nombre,
        especialidad,
        CONCAT(LEFT(telefono, 3), '****') AS telefono_oculto
    FROM MEDICO
    WHERE id_medico = p_id;
END $$
DELIMITER ;

CALL sp_obtener_medico_enmascarado(1);`,
        solutionQuery: `CALL sp_obtener_medico_enmascarado(1);`,
        expectedResultNote: 'Muestra los datos del médico con los últimos 4 dígitos del teléfono reemplazados por asteriscos.'
      }
    ]
  },
  {
    id: 6,
    slug: 'wb6-cursores',
    title: 'Workbook 6: Cursores',
    badgeText: 'WB6 • Iteración de Filas',
    iconName: 'ListOrdered',
    description: 'Procesamiento registro a registro con Cursores en MySQL: DECLARE CURSOR, HANDLER FOR NOT FOUND, OPEN, FETCH, LOOP, LEAVE y CLOSE.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Ciclo de Vida de un Cursor',
        content: [
          'Un cursor permite recorrer el conjunto de resultados de una consulta SELECT fila por fila para aplicar procesamiento secuencial.',
          'En MySQL los cursores son de solo lectura (READ ONLY) y de avance rápido (FORWARD ONLY).'
        ],
        keyPoints: [
          '1. DECLARE CURSOR FOR: Define la consulta SELECT asociada.',
          '2. DECLARE CONTINUE HANDLER FOR NOT FOUND: Define el flag de término cuando el cursor alcanza la última fila.',
          '3. OPEN cursor: Evalúa la consulta y asigna el puntero inicial.',
          '4. FETCH cursor INTO vars: Extrae la fila actual y avanza el puntero.',
          '5. CLOSE cursor: Libera la memoria consumida por el cursor.'
        ]
      },
      {
        title: '2. Sintaxis Estándar del Bucle LOOP',
        content: [
          'Es fundamental utilizar una estructura de control con etiqueta y comprobación de salida mediante LEAVE.'
        ],
        syntax: 'DELIMITER $$\nCREATE PROCEDURE sp_listar_hospitales_cursor()\nBEGIN\n    DECLARE v_done INT DEFAULT 0;\n    DECLARE v_id INT;\n    DECLARE v_nombre VARCHAR(100);\n    \n    -- Declaración del cursor\n    DECLARE cur_hospital CURSOR FOR SELECT id_hospital, nombre FROM HOSPITAL;\n    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = 1;\n    \n    OPEN cur_hospital;\n    \n    read_loop: LOOP\n        FETCH cur_hospital INTO v_id, v_nombre;\n        IF v_done = 1 THEN\n            LEAVE read_loop;\n        END IF;\n        -- Procesar fila (ej: imprimir o insertar en bitácora)\n    END LOOP read_loop;\n    \n    CLOSE cur_hospital;\nEND $$\nDELIMITER ;',
        codeExample: `CALL sp_listar_hospitales_cursor();`
      }
    ],
    exercises: [
      {
        id: 'wb6-ex1',
        title: 'Cursor para Reporte Sintetizado de Pacientes por Ciudad',
        description: 'Implementa un procedimiento iterativo con cursor que recorra los pacientes filtrando los que residen en la ciudad de "El Alto".',
        difficulty: 'Avanzado',
        initialQuery: `DELIMITER $$
CREATE PROCEDURE sp_pacientes_el_alto()\nBEGIN
    DECLARE v_fin INT DEFAULT 0;
    DECLARE v_nombre VARCHAR(100);
    DECLARE cur_pacientes CURSOR FOR SELECT nombre FROM PACIENTE WHERE direccion LIKE '%El Alto%';
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_fin = 1;
    
    OPEN cur_pacientes;
    bucle: LOOP
        FETCH cur_pacientes INTO v_nombre;
        IF v_fin = 1 THEN
            LEAVE bucle;
        END IF;
    END LOOP bucle;
    CLOSE cur_pacientes;
END $$
DELIMITER ;

SELECT nombre, direccion FROM PACIENTE WHERE direccion LIKE '%El Alto%';`,
        solutionQuery: `SELECT nombre, direccion FROM PACIENTE WHERE direccion LIKE '%El Alto%';`,
        expectedResultNote: 'Retorna las filas de pacientes coincidentes procesadas secuencialmente.'
      }
    ]
  },
  {
    id: 7,
    slug: 'wb7-transacciones',
    title: 'Workbook 7: Transacciones',
    badgeText: 'WB7 • ACID & Control',
    iconName: 'GitCommit',
    description: 'Gestión de la integridad transaccional (ACID), comandos START TRANSACTION, COMMIT, ROLLBACK y puntos de restauración con SAVEPOINT.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Principios ACID y Control Transaccional',
        content: [
          'Una Transacción es una unidad lógica de trabajo que consta de una o más sentencias SQL ejecutadas de forma atómica.',
          'Las transacciones garantizan los principios ACID: Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad.'
        ],
        tables: {
          headers: ['Comando', 'Función', 'Efecto en la Base de Datos'],
          rows: [
            ['START TRANSACTION', 'Inicia una nueva unidad transaccional', 'Deshabilita el autocommit temporal para la sesión.'],
            ['COMMIT', 'Confirma y guarda permanentemente los cambios', 'Escribe de forma duradera en el motor InnoDB.'],
            ['ROLLBACK', 'Cancela y revierte todos los cambios hechos', 'Restaura las filas al estado previo al START TRANSACTION.'],
            ['SAVEPOINT nombre', 'Establece un punto intermedio de control', 'Permite hacer ROLLBACK TO SAVEPOINT parcial.']
          ]
        }
      },
      {
        title: '2. Ejemplo de Transacción Completa con Savepoint',
        content: [
          'Los puntos de control evitan deshacer operaciones valiosas anteriores dentro de la misma transacción.'
        ],
        syntax: 'START TRANSACTION;\n\nINSERT INTO MEDICO (nombre, especialidad, telefono) VALUES (\'Dr. Roberto Vaca\', \'Pediatría\', \'78912345\');\nSET @id_medico_nuevo = LAST_INSERT_ID();\n\nSAVEPOINT sp_medico_creado;\n\n-- Intento de asignación a hospital\nINSERT INTO TRABAJA (id_medico, id_hospital) VALUES (@id_medico_nuevo, 1);\n\n-- Si ocurre un problema en la asignación:\nROLLBACK TO SAVEPOINT sp_medico_creado;\n\n-- Confirmar únicamente la creación del médico\nCOMMIT;',
        codeExample: `START TRANSACTION;
UPDATE MEDICO SET telefono = '70000001' WHERE id_medico = 1;
ROLLBACK;
SELECT id_medico, telefono FROM MEDICO WHERE id_medico = 1;`
      }
    ],
    exercises: [
      {
        id: 'wb7-ex1',
        title: 'Simulación de Asignación Transaccional con Rollback',
        description: 'Prueba una transacción que intente actualizar la dirección de un hospital y luego ejecute un ROLLBACK para comprobar la persistencia de datos.',
        difficulty: 'Intermedio',
        initialQuery: `START TRANSACTION;
UPDATE HOSPITAL SET direccion = 'Nueva Av. Central #999' WHERE id_hospital = 1;
SELECT id_hospital, nombre, direccion FROM HOSPITAL WHERE id_hospital = 1;
ROLLBACK;
SELECT id_hospital, nombre, direccion FROM HOSPITAL WHERE id_hospital = 1;`,
        solutionQuery: `START TRANSACTION;
UPDATE HOSPITAL SET direccion = 'Nueva Av. Central #999' WHERE id_hospital = 1;
ROLLBACK;
SELECT id_hospital, nombre, direccion FROM HOSPITAL WHERE id_hospital = 1;`,
        expectedResultNote: 'El primer SELECT reflejará la modificación temporal, y el segundo SELECT confirmará que el ROLLBACK restituyó el valor original.'
      }
    ]
  },
  {
    id: 8,
    slug: 'wb8-triggers',
    title: 'Workbook 8: Triggers (Disparadores)',
    badgeText: 'WB8 • Auditoría y Validación',
    iconName: 'Zap',
    description: 'Automatización con Triggers (BEFORE/AFTER, INSERT/UPDATE/DELETE), uso de NEW y OLD, y lanzamiento de excepciones con SIGNAL SQLSTATE.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Eventos y Tiempos de Disparo',
        content: [
          'Un Trigger es un objeto de base de datos asociado a una tabla que se ejecuta automáticamente cuando ocurre un evento DML (INSERT, UPDATE o DELETE).',
          'Tiempos de ejecución: BEFORE (se dispara antes de validar la inserción/cambio) y AFTER (se dispara inmediatamente después de modificar la tabla).'
        ],
        tables: {
          headers: ['Evento DML', 'Objeto OLD', 'Objeto NEW'],
          rows: [
            ['INSERT', 'No disponible (NULL)', 'Contiene los nuevos valores a insertar (NEW.columna)'],
            ['UPDATE', 'Contiene los valores antes del cambio (OLD.columna)', 'Contiene los nuevos valores asignados (NEW.columna)'],
            ['DELETE', 'Contiene los valores de la fila eliminada (OLD.columna)', 'No disponible (NULL)']
          ]
        }
      },
      {
        title: '2. Validación con SIGNAL SQLSTATE 45000',
        content: [
          'Para abortar una operación DML no deseada dentro de un trigger BEFORE, se genera un error mediante SIGNAL SQLSTATE \'45000\'.'
        ],
        syntax: 'DELIMITER $$\nCREATE TRIGGER trg_validar_telefono_paciente\nBEFORE INSERT ON PACIENTE\nFOR EACH ROW\nBEGIN\n    IF LENGTH(NEW.telefono) != 8 THEN\n        SIGNAL SQLSTATE \'45000\'\n        SET MESSAGE_TEXT = \'Error: El número de teléfono celular debe tener exactamente 8 dígitos.\';\n    END IF;\nEND $$\nDELIMITER ;',
        codeExample: `-- Creación de Bitácora de Auditoría para Cambios en Médicos
CREATE TABLE IF NOT EXISTS AUDITORIA_MEDICO (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_medico INT,
    telefono_antiguo VARCHAR(15),
    telefono_nuevo VARCHAR(15),
    fecha_modificacion DATETIME,
    usuario VARCHAR(50)
);

DELIMITER $$
CREATE TRIGGER trg_audit_medico_update
AFTER UPDATE ON MEDICO
FOR EACH ROW
BEGIN
    IF OLD.telefono <> NEW.telefono THEN
        INSERT INTO AUDITORIA_MEDICO (id_medico, telefono_antiguo, telefono_nuevo, fecha_modificacion, usuario)
        VALUES (NEW.id_medico, OLD.telefono, NEW.telefono, NOW(), USER());
    END IF;
END $$
DELIMITER ;`
      }
    ],
    exercises: [
      {
        id: 'wb8-ex1',
        title: 'Auditoría de Modificación de Teléfonos',
        description: 'Prueba la ejecución de un trigger de auditoría al modificar el número telefónico de un médico.',
        difficulty: 'Avanzado',
        initialQuery: `UPDATE MEDICO SET telefono = '71112233' WHERE id_medico = 1;
SELECT * FROM AUDITORIA_MEDICO ORDER BY id_auditoria DESC LIMIT 1;`,
        solutionQuery: `UPDATE MEDICO SET telefono = '71112233' WHERE id_medico = 1;
SELECT * FROM AUDITORIA_MEDICO ORDER BY id_auditoria DESC LIMIT 1;`,
        expectedResultNote: 'Registra de manera automática la fila con OLD.telefono y NEW.telefono en la tabla de auditoría.'
      }
    ]
  },
  {
    id: 9,
    slug: 'wb9-conectividad-bd',
    title: 'Workbook 9: Conectividad a Base de Datos',
    badgeText: 'WB9 • Node.js & Python',
    iconName: 'Network',
    description: 'Integración y conectividad a MySQL desde lenguajes de programación: Node.js (mysql2 con Promises) y Python (mysql-connector & Streamlit).',
    category: 'Integración & Seguridad',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Conectividad en Node.js (Driver mysql2)',
        content: [
          'En entornos JavaScript/Node.js se utiliza la librería mysql2/promise para manejar conexiones asíncronas de alto rendimiento con Async/Await.',
          'Se recomienda emplear un Connection Pool (createPool) para optimizar el reúso de sockets.'
        ],
        syntax: `// Archivo: db.js (Node.js)
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wb_hospital',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;`,
        codeExample: `// Archivo: executeQuery.js
const pool = require('./db');

async function obtenerMedicos() {
  try {
    const [rows, fields] = await pool.query('SELECT * FROM MEDICO WHERE especialidad = ?', ['Cardiología']);
    console.log('Médicos encontrados:', rows);
    return rows;
  } catch (error) {
    console.error('Error al ejecutar consulta:', error.message);
    throw error;
  }
}`
      },
      {
        title: '2. Conectividad en Python (mysql-connector-python)',
        content: [
          'En Python se utiliza el conector oficial de MySQL interactuando a través de objetos cursor.'
        ],
        syntax: `# Archivo: app.py (Python)
import mysql.connector

try:
    conexion = mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="wb_hospital"
    )
    if conexion.is_connected():
        cursor = conexion.cursor(dictionary=True)
        cursor.execute("SELECT * FROM HOSPITAL")
        hospitales = cursor.fetchall()
        for h in hospitales:
            print(f"ID: {h['id_hospital']} - Nombre: {h['nombre']}")
except mysql.connector.Error as err:
    print(f"Error de conexión: {err}")
finally:
    if 'conexion' in locals() and conexion.is_connected():
        cursor.close()
        conexion.close()`,
        codeExample: `# Integración con Streamlit para dashboard interactivo
import streamlit as st
import mysql.connector

st.title("Panel de Administración - Ayuda Workbooks")
# Código de renderizado Streamlit...`
      }
    ],
    exercises: [
      {
        id: 'wb9-ex1',
        title: 'Verificación de Estructura de Endpoint Express API',
        description: 'Revisa la respuesta JSON que retorna la API Node.js cuando la interfaz frontend solicita ejecutar una consulta.',
        difficulty: 'Intermedio',
        initialQuery: 'SELECT id_medico, nombre FROM MEDICO LIMIT 5;',
        solutionQuery: 'SELECT id_medico, nombre FROM MEDICO LIMIT 5;',
        expectedResultNote: 'La API convierte las columnas y filas de MySQL en un objeto JSON consumible por la consola React.'
      }
    ]
  },
  {
    id: 10,
    slug: 'wb10-gestion-usuarios',
    title: 'Workbook 10: Gestión de Usuarios y Roles',
    badgeText: 'WB10 • Seguridad SQL',
    iconName: 'ShieldCheck',
    description: 'Control de acceso, administración de usuarios (`CREATE USER`), privilegios DDL/DML (`GRANT`, `REVOKE`) y eliminación de cuentas (`DROP USER`).',
    category: 'Integración & Seguridad',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Modelo de Seguridad e Identificación de Usuarios',
        content: [
          'En MySQL la identidad de un usuario se compone del nombre de cuenta y del host desde el cual se conecta: \'usuario\'@\'host\'.',
          'Hosts comunes: \'localhost\' (solo local), \'%\' (cualquier IP remota), \'192.168.1.%\' (red local especificada).'
        ],
        tables: {
          headers: ['Comando de Seguridad', 'Propósito', 'Sintaxis de Ejemplo'],
          rows: [
            ['CREATE USER', 'Crea una cuenta con contraseña segura', 'CREATE USER \'recepcion\'@\'localhost\' IDENTIFIED BY \'Pass123!\';'],
            ['GRANT', 'Concede permisos específicos sobre BD/Tablas', 'GRANT SELECT, INSERT ON wb_hospital.* TO \'recepcion\'@\'localhost\';'],
            ['REVOKE', 'Retira permisos otorgados previamente', 'REVOKE INSERT ON wb_hospital.* FROM \'recepcion\'@\'localhost\';'],
            ['FLUSH PRIVILEGES', 'Recarga las tablas de concesiones en memoria', 'FLUSH PRIVILEGES;'],
            ['DROP USER', 'Elimina definitivamente la cuenta de usuario', 'DROP USER \'recepcion\'@\'localhost\';']
          ]
        }
      },
      {
        title: '2. Ejemplo Completo de Matriz de Permisos',
        content: [
          'Es recomendable aplicar el Principio del Menor Privilegio (Least Privilege Principle).'
        ],
        syntax: '-- 1. Crear usuario de consulta únicamente\nCREATE USER \'auditor\'@\'localhost\' IDENTIFIED BY \'Audit2025$\';\n\n-- 2. Otorgar solo lecturas en la base de datos wb_hospital\nGRANT SELECT ON wb_hospital.* TO \'auditor\'@\'localhost\';\n\n-- 3. Ver permisos asignados\nSHOW GRANTS FOR \'auditor\'@\'localhost\';\n\n-- 4. Revocar permiso\nREVOKE SELECT ON wb_hospital.* FROM \'auditor\'@\'localhost\';',
        codeExample: `SHOW GRANTS FOR CURRENT_USER();`
      }
    ],
    exercises: [
      {
        id: 'wb10-ex1',
        title: 'Inspección de Permisos de la Sesión Actual',
        description: 'Ejecuta la consulta de seguridad para visualizar todos los privilegios concedidos a tu usuario activo en MySQL.',
        difficulty: 'Fácil',
        initialQuery: 'SHOW GRANTS FOR CURRENT_USER();',
        solutionQuery: 'SHOW GRANTS FOR CURRENT_USER();',
        expectedResultNote: 'Lista todos los privilegios (GRANT ALL PRIVILEGES, SELECT, etc.) asignados a la sesión.'
      }
    ]
  }
];
