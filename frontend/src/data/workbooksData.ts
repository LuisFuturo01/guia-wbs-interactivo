import type { WorkbookData } from '../types/workbook';

export const WORKBOOKS_DATA: WorkbookData[] = [
  {
    id: 1,
    slug: 'wb1-instalacion-mysql',
    title: 'Workbook 1: Instalación de MySQL',
    badgeText: 'WB1 • Setup & XAMPP',
    iconName: 'Server',
    description: 'Guía paso a paso para la instalación de MySQL 8.0 a través de XAMPP, habilitación de servicios Apache y MySQL, y creación de bases de datos y tablas mediante phpMyAdmin y Consola SQL.',
    category: 'Administración',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Características del SGBD y Prerrequisitos',
        content: [
          'MySQL 8.0.x es el motor de base de datos relacional incluido dentro de la distribución de XAMPP 8.x para entornos de laboratorio y desarrollo.',
          'Esta guía oficial desarrollada por el equipo Central Obrera de Base de Datos (COB) detalla el proceso completo para sistemas Windows 10/11 (también compatible con Linux y macOS).'
        ],
        keyPoints: [
          'Permisos de Administrador requeridos en el equipo.',
          'Descargar instalador oficial de XAMPP (xampp-windows-x64-8.2.12-0-installer.exe).',
          'Al menos 2 GB de memoria RAM recomendados (1 GB libre en disco).',
          'Puerto por defecto para el servicio MySQL: 3306.'
        ]
      },
      {
        title: '2. Proceso de Instalación Paso a Paso',
        content: [
          'Sigue los pasos secuenciales para completar la instalación de la suite XAMPP en tu equipo.'
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Descargar XAMPP',
            description: 'Descargar XAMPP desde la página oficial: https://www.apachefriends.org/es/index.html. Seleccionar la versión adaptada para Windows.',
            image: '/img/wb1_img1.png'
          },
          {
            stepNumber: 2,
            title: 'Ejecutar el instalador',
            description: 'Abrir el archivo descargado (xampp-windows-x64-8.2.12-0-installer.exe).',
            image: '/img/wb1_img2.png'
          },
          {
            stepNumber: 3,
            title: 'Permisos del Antivirus',
            description: 'Si el antivirus solicita permisos de instalación, seleccionar la opción "Sí".',
            image: '/img/wb1_img3.png'
          },
          {
            stepNumber: 4,
            title: 'Control de Cuentas de Usuario (UAC)',
            description: 'Seleccionar "Aceptar" en el aviso de advertencia del Control de Cuentas de Usuario.',
            image: '/img/wb1_img4.png'
          },
          {
            stepNumber: 5,
            title: 'Ventana de Setup',
            description: 'En la ventana inicial de bienvenida del instalador, hacer clic en "Next".'
          },
          {
            stepNumber: 6,
            title: 'Seleccionar Componentes',
            description: 'Dejar seleccionados todos los componentes recomendados por defecto (Server Apache, MySQL, PHP, phpMyAdmin) y pulsar "Next".',
            image: '/img/wb1_img5.png'
          },
          {
            stepNumber: 7,
            title: 'Directorio de Instalación',
            description: 'Mantener la ruta por defecto C:\\xampp y hacer clic en "Next".'
          },
          {
            stepNumber: 8,
            title: 'Selección de Lenguaje',
            description: 'Dejar el lenguaje por defecto en inglés y avanzar haciendo clic en "Next".'
          },
          {
            stepNumber: 9,
            title: 'Finalizar la Instalación',
            description: 'Una vez finalizada la copia de archivos, presionar "Finish" para iniciar el XAMPP Control Panel.',
            image: '/img/wb1_img6.png'
          }
        ]
      },
      {
        title: '3. Configuración y Creación de la Base de Datos',
        content: [
          'Habilitación de los servicios y acceso a la consola de administración gráfica phpMyAdmin.'
        ],
        steps: [
          {
            stepNumber: 10,
            title: 'Iniciar XAMPP Control Panel',
            description: 'Buscar la aplicación XAMPP Control Panel en la barra de búsqueda de Windows y ejecutarla.',
            image: '/img/wb1_img7.png'
          },
          {
            stepNumber: 11,
            title: 'Activar Servicios Apache y MySQL',
            description: 'Hacer clic en el botón "Start" en las filas de Apache y MySQL hasta que ambos se muestren resaltados en color verde.',
            image: '/img/wb1_img8.png'
          },
          {
            stepNumber: 12,
            title: 'Acceder a phpMyAdmin',
            description: 'Hacer clic en el botón "Admin" del módulo MySQL para abrir la interfaz web http://localhost/phpmyadmin/ en el navegador.'
          },
          {
            stepNumber: 13,
            title: 'Crear la Base de Datos',
            description: 'En phpMyAdmin, seleccionar "Nueva" en el menú lateral. Escribir el nombre (ej. MiprimerBD o learning_db), seleccionar la intercalación utf8mb4_general_ci y hacer clic en "Crear".',
            image: '/img/wb1_img9.png'
          },
          {
            stepNumber: 14,
            title: 'Crear Tablas',
            description: 'Especificar el nombre de la tabla y número de columnas en la interfaz gráfica o usar el editor SQL.',
            note: 'Se pueden crear objetos mediante la interfaz gráfica o escribiendo instrucciones DDL directamente.'
          },
          {
            stepNumber: 15,
            title: 'Consola SQL',
            description: 'Acceder al apartado "SQL" que funciona como editor de consultas para ejecutar comandos directamente.',
            image: '/img/wb1_img10.png'
          }
        ]
      }
    ],
    exercises: [] // Sin ejercicios prácticos SQL en las instrucciones
  },
  {
    id: 2,
    slug: 'wb2-import-export',
    title: 'Workbook 2: Importación y Exportación MySQL',
    badgeText: 'WB2 • Respaldo SQL',
    iconName: 'DatabaseBackup',
    description: 'Instrucciones detalladas paso a paso para la importación y exportación de archivos de respaldo con extensión .sql a través de phpMyAdmin.',
    category: 'Administración',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Proceso de Importación de Bases de Datos',
        content: [
          'La importación permite restaurar tablas, estructuras DDL y volcados de datos DML guardados previamente en archivos .sql.'
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Iniciar servicios XAMPP',
            description: 'Iniciar Apache y MySQL desde el XAMPP Control Panel.',
            image: '/img/wb2_img1.png'
          },
          {
            stepNumber: 2,
            title: 'Acceder a phpMyAdmin',
            description: 'Ingresar a http://localhost/phpmyadmin/ (Usuario: root, Contraseña: vacía).'
          },
          {
            stepNumber: 3,
            title: 'Crear Base de Datos receptora',
            description: 'Ir a "Bases de datos", asignar nombre (ej. pruebawb2 o learning_db) y hacer clic en "Crear".',
            image: '/img/wb2_img2.png'
          },
          {
            stepNumber: 4,
            title: 'Verificar creación',
            description: 'Confirmar que la base de datos aparezca en el panel lateral izquierdo.'
          },
          {
            stepNumber: 5,
            title: 'Seleccionar archivo .sql',
            description: 'Ingresar a la pestaña "IMPORTAR" y hacer clic en "Seleccionar archivo" para cargar el archivo SQL.',
            image: '/img/wb2_img3.png'
          },
          {
            stepNumber: 6,
            title: 'Ejecutar Importación',
            description: 'Desplazarse al final de la página y presionar el botón "Importar".'
          },
          {
            stepNumber: 7,
            title: 'Confirmar resultado',
            description: 'Verificar el mensaje ¡IMPORTADO CORRECTAMENTE! y comprobar que las tablas aparezcan listadas.',
            image: '/img/wb2_img4.png'
          }
        ]
      },
      {
        title: '2. Proceso de Exportación (Respaldo SQL)',
        content: [
          'La exportación genera un script completo con sentencias CREATE TABLE e INSERT INTO.'
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Configurar Exportación',
            description: 'Seleccionar la base de datos, hacer clic en "EXPORTAR", elegir Método rápido y Formato SQL.',
            image: '/img/wb2_img5.png'
          },
          {
            stepNumber: 2,
            title: 'Ejecutar Exportación',
            description: 'Presionar "Exportar". El navegador descargará automáticamente el archivo .sql.'
          },
          {
            stepNumber: 3,
            title: 'Verificar contenido del respaldo',
            description: 'Abrir el archivo descargado en un editor de texto y confirmar las sentencias DDL y DML.',
            image: '/img/wb2_img6.png'
          }
        ]
      }
    ],
    exercises: [] // Sin ejercicios prácticos SQL en las instrucciones
  },
  {
    id: 3,
    slug: 'wb3-ddl-dml',
    title: 'Workbook 3: DDL y DML MySQL',
    badgeText: 'WB3 • Tablas y Datos',
    iconName: 'Table',
    description: 'Definición de Lenguaje de Estructura (CREATE, ALTER, DROP, TRUNCATE, Constraints) y Manipulación (INSERT, UPDATE, DELETE) basado en el Modelo Hospitalario.',
    category: 'Modelado & DDL',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. DDL - Lenguaje de Definición de Datos',
        content: [
          'Sentencias empleadas para crear, alterar y eliminar objetos del motor de base de datos.'
        ],
        steps: [
          {
            stepNumber: 1,
            title: 'Modelo Relacional Hospitalario DDL',
            description: 'Diagrama Entidad-Relación y tablas del modelo de base de datos del hospital.',
            image: '/img/wb3_img1.png'
          }
        ],
        tables: {
          headers: ['Comando', 'Descripción general', 'Sintaxis de ejemplo'],
          rows: [
            ['CREATE TABLE', 'Crea una nueva tabla', 'CREATE TABLE MEDICO (id INT PRIMARY KEY, nombre VARCHAR(100));'],
            ['ALTER TABLE', 'Modifica la estructura de una tabla', 'ALTER TABLE PACIENTE ADD email VARCHAR(100);'],
            ['DROP TABLE', 'Elimina permanentemente una tabla', 'DROP TABLE IF EXISTS TEMPORAL;'],
            ['TRUNCATE TABLE', 'Vacía todos los registros de una tabla', 'TRUNCATE TABLE INTERNADO;']
          ]
        }
      },
      {
        title: '2. DML - Lenguaje de Manipulación de Datos',
        content: [
          'Sentencias para poblar, modificar y borrar filas individuales o masivas.'
        ],
        syntax: 'INSERT INTO HOSPITAL (id_Hospital, nombre, direccion) VALUES (1, \'Hospital Obrero\', \'La Paz\');\n\nUPDATE PACIENTE SET direccion = \'Av. Montes\' WHERE id_paciente = 7;\n\nDELETE FROM MEDICO WHERE id_medico = 20;',
        codeExample: `-- Script DDL Inicial del Modelo Hospitalario
CREATE TABLE HOSPITAL (
    id_Hospital INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255)
);

CREATE TABLE MEDICO (
    id_medico INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE,
    especialidad VARCHAR(100)
);

CREATE TABLE PACIENTE (
    id_paciente INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE
);`
      }
    ],
    exercises: [
      {
        id: 'wb3-ddl-ex1',
        title: 'DDL Ej. 1: Agregar columna email a PACIENTE',
        description: 'Agrega la columna email de tipo VARCHAR(100) a la tabla PACIENTE.',
        difficulty: 'Fácil',
        initialQuery: 'ALTER TABLE PACIENTE ADD email VARCHAR(100);',
        solutionQuery: 'ALTER TABLE PACIENTE ADD email VARCHAR(100);',
        expectedResultNote: 'Agrega la columna email al esquema PACIENTE.'
      },
      {
        id: 'wb3-ddl-ex3',
        title: 'DDL Ej. 3: Renombrar columna ci a documento_identidad',
        description: 'Renombra la columna ci de la tabla MEDICO por documento_identidad.',
        difficulty: 'Intermedio',
        initialQuery: 'ALTER TABLE MEDICO RENAME COLUMN ci TO documento_identidad;',
        solutionQuery: 'ALTER TABLE MEDICO RENAME COLUMN ci TO documento_identidad;',
        expectedResultNote: 'Renombra la columna en MySQL 8.0+.'
      },
      {
        id: 'wb3-dml-ex1',
        title: 'DML Ej. 1: Insertar nuevo hospital',
        description: 'Inserta un nuevo hospital con ID 21 y nombre "Hospital San Gabriel".',
        difficulty: 'Fácil',
        initialQuery: 'INSERT INTO HOSPITAL (id_Hospital, nombre, direccion) VALUES (21, \'Hospital San Gabriel\', \'La Paz\');',
        solutionQuery: 'INSERT INTO HOSPITAL (id_Hospital, nombre, direccion) VALUES (21, \'Hospital San Gabriel\', \'La Paz\');\nSELECT * FROM HOSPITAL WHERE id_Hospital = 21;',
        expectedResultNote: 'Inserta 1 registro en la tabla HOSPITAL.'
      },
      {
        id: 'wb3-dml-ex10',
        title: 'DML Ej. 10: Contar médicos por hospital',
        description: 'Cuenta cuántos médicos están asignados a cada hospital.',
        difficulty: 'Intermedio',
        initialQuery: 'SELECT id_Hospital, COUNT(*) AS cantidad_medicos FROM TRABAJA GROUP BY id_Hospital;',
        solutionQuery: 'SELECT id_Hospital, COUNT(*) AS cantidad_medicos FROM TRABAJA GROUP BY id_Hospital;',
        expectedResultNote: 'Retorna el resumen de conteo agrupado.'
      }
    ]
  },
  {
    id: 4,
    slug: 'wb4-programacion-procedural-funciones',
    title: 'Workbook 4: Programación Procedural - Funciones',
    badgeText: 'WB4 • Stored Functions',
    iconName: 'Code2',
    description: 'Construcción de Funciones Almacenadas en MySQL, uso de DELIMITER, RETURNS, DETERMINISTIC y declaración de variables locales.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Definición y Reglas de las Funciones Almacenadas',
        content: [
          'Una función almacenada es un bloque procedural precompilado que acepta parámetros de entrada (IN) y retorna OBLIGATORIAMENTE un único valor mediante RETURN.',
          'En MySQL todos los parámetros de una función son siempre de entrada (IN).'
        ],
        tables: {
          headers: ['Instrucción', 'Sintaxis', 'Ejemplo'],
          rows: [
            ['DECLARE', 'DECLARE variable tipo;', 'DECLARE v_nombre VARCHAR(100);'],
            ['SET', 'SET variable = expresión;', 'SET v_total = 10 + 5;'],
            ['IF THEN ELSE', 'IF cond THEN ... ELSE ... END IF;', 'IF v_nota >= 51 THEN SET v_est=\'Aprobado\'; END IF;'],
            ['SELECT INTO', 'SELECT col INTO var FROM tabla...', 'SELECT nombre INTO v_nombre FROM MEDICO WHERE id=1;']
          ]
        },
        syntax: 'DELIMITER $$\nCREATE FUNCTION nombre_funcion(p_param INT)\nRETURNS VARCHAR(100)\nDETERMINISTIC\nBEGIN\n    DECLARE v_resultado VARCHAR(100);\n    -- Código de la función\n    RETURN v_resultado;\nEND $$\nDELIMITER ;',
        codeExample: `-- Ejemplo Base: Obtener nombre de un hospital por su ID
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

SELECT nombre_hospital(1) AS hospital_nombre;`
      }
    ],
    exercises: [
      {
        id: 'wb4-ex2',
        title: 'Función: Obtener nombre de médico por ID',
        description: 'Crea la función `nombre_medico(p_id_medico INT)` que devuelva el nombre completo del médico.',
        difficulty: 'Fácil',
        initialQuery: `DELIMITER $$
CREATE FUNCTION nombre_medico(p_id_medico INT) 
RETURNS VARCHAR(100) 
DETERMINISTIC
BEGIN
    DECLARE v_nombre VARCHAR(100);
    SELECT nombre INTO v_nombre FROM MEDICO WHERE id_medico = p_id_medico;
    RETURN v_nombre;
END $$
DELIMITER ;

SELECT nombre_medico(1);`,
        solutionQuery: `SELECT nombre_medico(1) AS nombre_doctor;`,
        expectedResultNote: 'Retorna el nombre del médico escalar.'
      },
      {
        id: 'wb4-ex8',
        title: 'Función: Verificar si un médico es Cardiólogo',
        description: 'Retorna "Si" o "No" según si la especialidad del médico es Cardiología.',
        difficulty: 'Intermedio',
        initialQuery: `DELIMITER $$
CREATE FUNCTION es_cardiologo(p_id_medico INT) 
RETURNS VARCHAR(2) 
DETERMINISTIC
BEGIN
    DECLARE v_especialidad VARCHAR(100);
    SELECT especialidad INTO v_especialidad FROM MEDICO WHERE id_medico = p_id_medico;
    IF v_especialidad = 'Cardiologia' THEN 
        RETURN 'Si'; 
    ELSE 
        RETURN 'No'; 
    END IF;
END $$
DELIMITER ;

SELECT es_cardiologo(1);`,
        solutionQuery: `SELECT es_cardiologo(1) AS es_cardiologo;`,
        expectedResultNote: 'Retorna "Si" o "No".'
      }
    ]
  },
  {
    id: 5,
    slug: 'wb5-procedimientos-almacenados',
    title: 'Workbook 5: Procedimientos Almacenados',
    badgeText: 'WB5 • Stored Procedures',
    iconName: 'Cpu',
    description: 'Creación de Procedimientos Almacenados, modos de parámetro IN, OUT, INOUT, manejo de excepciones con DECLARE EXIT HANDLER y ejercicios recreativos.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Parámetros y Estructura en MySQL',
        content: [
          'Un procedimiento almacenado ejecuta tareas complejas, no requiere retornar un valor escalar y se invoca mediante CALL.',
          'Soporta modos IN, OUT e INOUT.'
        ],
        tables: {
          headers: ['Modo', 'Descripción', 'Ejemplo de declaración'],
          rows: [
            ['IN', 'Parámetro de Entrada (Default)', 'IN p_id INT'],
            ['OUT', 'Parámetro de Salida', 'OUT p_total INT'],
            ['INOUT', 'Entrada y Salida modificable', 'INOUT p_contador INT']
          ]
        },
        syntax: 'DELIMITER $$\nCREATE PROCEDURE sp_contar_hospitales_medico (\n    IN p_medico_id INT, \n    OUT p_total INT\n)\nBEGIN\n    SELECT COUNT(*) INTO p_total\n    FROM TRABAJA\n    WHERE id_medico = p_medico_id;\nEND $$\nDELIMITER ;',
        codeExample: `-- Invocación con variable de sesión de salida
CALL sp_contar_hospitales_medico(1, @total);
SELECT @total AS total_hospitales;`
      }
    ],
    exercises: [
      {
        id: 'wb5-ex1',
        title: 'SP: Enmascarar teléfono de un médico',
        description: 'Crea e invoca un procedimiento `mostrar_medico_enmascarado` que oculte los primeros dígitos del teléfono.',
        difficulty: 'Intermedio',
        initialQuery: `DELIMITER $$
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

CALL mostrar_medico_enmascarado(1);`,
        solutionQuery: `CALL mostrar_medico_enmascarado(1);`,
        expectedResultNote: 'Retorna el teléfono con asteriscos de enmascaramiento.'
      },
      {
        id: 'wb5-rec1',
        title: 'Ejercicio Recreativo: Secuencia Tribonacci de Turnos',
        description: 'Genera una tabla de 20 registros con la secuencia de Tribonacci para asignar turnos médicos.',
        difficulty: 'Avanzado',
        initialQuery: `DELIMITER $$
CREATE PROCEDURE generar_turnos_tribonacci()
BEGIN
    DECLARE v_contador INT DEFAULT 1;
    DECLARE v_a INT DEFAULT 0;
    DECLARE v_b INT DEFAULT 1;
    DECLARE v_c INT DEFAULT 1;
    DECLARE v_siguiente INT;
    DECLARE v_nombre VARCHAR(50);
    
    DROP TABLE IF EXISTS TURNOS_TRIBONACCI;
    CREATE TABLE TURNOS_TRIBONACCI (No_Turno INT, Medico VARCHAR(50));
    
    WHILE v_contador <= 20 DO
        SET v_nombre = IF(v_contador % 2 = 0, 'Dra. Grey', 'Dr. House');
        INSERT INTO TURNOS_TRIBONACCI VALUES (v_a, v_nombre);
        SET v_siguiente = v_a + v_b + v_c;
        SET v_a = v_b; v_b = v_c; v_c = v_siguiente;
        SET v_contador = v_contador + 1;
    END WHILE;
    SELECT * FROM TURNOS_TRIBONACCI;
END$$
DELIMITER ;

CALL generar_turnos_tribonacci();`,
        solutionQuery: `CALL generar_turnos_tribonacci();`,
        expectedResultNote: 'Pobla la tabla con la secuencia de Tribonacci.'
      }
    ]
  },
  {
    id: 6,
    slug: 'wb6-cursores',
    title: 'Workbook 6: Cursores',
    badgeText: 'WB6 • Iteración de Filas',
    iconName: 'ListOrdered',
    description: 'Procesamiento registro a registro con Cursores en MySQL: DECLARE CURSOR, HANDLER FOR NOT FOUND, OPEN, FETCH INTO, LOOP y CLOSE.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Ciclo de Vida del Cursor en MySQL',
        content: [
          'Un cursor es una estructura que permite recorrer fila por fila el resultado de una consulta SELECT dentro de un procedimiento almacenado.'
        ],
        keyPoints: [
          '1. DECLARE cursor_name CURSOR FOR select_statement;',
          '2. DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_fin = 1;',
          '3. OPEN cursor_name;',
          '4. FETCH cursor_name INTO var1, var2;',
          '5. CLOSE cursor_name;'
        ],
        syntax: 'DELIMITER //\nCREATE PROCEDURE ej_teoria_cursor()\nBEGIN\n    DECLARE v_nombre VARCHAR(100);\n    DECLARE fin INT DEFAULT 0;\n    DECLARE c_hosp CURSOR FOR SELECT nombre FROM HOSPITAL;\n    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;\n    \n    OPEN c_hosp;\n    bucle: LOOP\n        FETCH c_hosp INTO v_nombre;\n        IF fin = 1 THEN LEAVE bucle; END IF;\n        SELECT CONCAT(\'Hospital: \', v_nombre);\n    END LOOP bucle;\n    CLOSE c_hosp;\nEND //\nDELIMITER ;',
        codeExample: `CALL ej_teoria_cursor();`
      }
    ],
    exercises: [
      {
        id: 'wb6-ex1',
        title: 'Cursor: Médicos de Cardiología con teléfono',
        description: 'Itera registro a registro con un cursor para listar el nombre y teléfono de todos los médicos de Cardiología.',
        difficulty: 'Avanzado',
        initialQuery: `DELIMITER //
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

CALL sp_ejercicio1();`,
        solutionQuery: `CALL sp_ejercicio1();`,
        expectedResultNote: 'Recorre iterativamente cada médico formateando el resultado.'
      }
    ]
  },
  {
    id: 7,
    slug: 'wb7-transacciones',
    title: 'Workbook 7: Transacciones',
    badgeText: 'WB7 • ACID & Control',
    iconName: 'GitCommit',
    description: 'Gestión de la integridad transaccional (ACID), comandos START TRANSACTION, COMMIT, ROLLBACK y puntos de control SAVEPOINT.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Principios ACID y Control Transaccional',
        content: [
          'Una transacción es una unidad lógica de trabajo indivisible garantizada por el motor InnoDB de MySQL.'
        ],
        tables: {
          headers: ['Instrucción', 'Propósito', 'Efecto'],
          rows: [
            ['START TRANSACTION / BEGIN', 'Inicia la transacción', 'Deshabilita el autocommit temporal.'],
            ['COMMIT', 'Guarda permanentemente', 'Escribe los cambios en disco.'],
            ['ROLLBACK', 'Cancela y revierte', 'Restaura la BD al estado inicial.'],
            ['SAVEPOINT nombre', 'Guarda punto intermedio', 'Permite ROLLBACK TO SAVEPOINT parcial.']
          ]
        },
        syntax: 'START TRANSACTION;\nINSERT INTO PACIENTE (id_paciente, nombre, ci) VALUES (21, \'Raúl Chávez\', \'2000021\');\nCOMMIT;',
        codeExample: `START TRANSACTION;
INSERT INTO ATIENDE (id_paciente, id_medico, fecha) VALUES (8, 4, '2026-08-03');
SAVEPOINT punto_guardado;
INSERT INTO INTERNADO (id_Hospital, id_paciente, fecha) VALUES (16, 8, '2026-08-03'); 
ROLLBACK TO punto_guardado;
COMMIT;`
      }
    ],
    exercises: [
      {
        id: 'wb7-ex2',
        title: 'Transacción: Asignar médico y deshacer con ROLLBACK',
        description: 'Prueba la reversión completa de una asignación en la tabla TRABAJA.',
        difficulty: 'Intermedio',
        initialQuery: `START TRANSACTION;
INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES (16, 20);
ROLLBACK;
SELECT * FROM TRABAJA WHERE id_Hospital = 16 AND id_medico = 20;`,
        solutionQuery: `START TRANSACTION;
INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES (16, 20);
ROLLBACK;`,
        expectedResultNote: 'El SELECT confirmará que no se insertó ninguna fila debido al ROLLBACK.'
      }
    ]
  },
  {
    id: 8,
    slug: 'wb8-triggers',
    title: 'Workbook 8: Triggers (Disparadores)',
    badgeText: 'WB8 • Auditoría y Validación',
    iconName: 'Zap',
    description: 'Automatización con Triggers (BEFORE/AFTER, INSERT/UPDATE/DELETE), uso de pseudo-tablas NEW/OLD y SIGNAL SQLSTATE 45000.',
    category: 'Programación Procedural',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Eventos DML y Tiempos de Disparo',
        content: [
          'Un trigger se ejecuta automáticamente ante eventos DML a nivel de fila (FOR EACH ROW).'
        ],
        tables: {
          headers: ['Evento DML', 'Objeto OLD', 'Objeto NEW'],
          rows: [
            ['INSERT', 'NULL', 'NEW.columna (Valores a insertar)'],
            ['UPDATE', 'OLD.columna (Valores previos)', 'NEW.columna (Nuevos valores)'],
            ['DELETE', 'OLD.columna (Valores eliminados)', 'NULL']
          ]
        },
        syntax: 'DELIMITER //\nCREATE TRIGGER trg_validar_telefono\nBEFORE INSERT ON PACIENTE\nFOR EACH ROW\nBEGIN\n    IF LENGTH(NEW.telefono) <> 8 THEN\n        SIGNAL SQLSTATE \'45000\' SET MESSAGE TEXT = \'El teléfono debe tener 8 dígitos.\';\n    END IF;\nEND //\nDELIMITER ;',
        codeExample: `-- Auditoría de Inserción en Pacientes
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
DELIMITER ;`
      }
    ],
    exercises: [
      {
        id: 'wb8-ex2',
        title: 'Trigger: Validar longitud de teléfono de paciente (= 8 dígitos)',
        description: 'Genera un error con SIGNAL SQLSTATE 45000 si el teléfono no tiene 8 dígitos.',
        difficulty: 'Avanzado',
        initialQuery: `DROP TRIGGER IF EXISTS trg_validar_telefono_pac;

DELIMITER //
CREATE TRIGGER trg_validar_telefono_pac
BEFORE INSERT ON PACIENTE
FOR EACH ROW
BEGIN
    IF LENGTH(NEW.telefono) <> 8 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El teléfono debe tener 8 dígitos.';
    END IF;
END //
DELIMITER ;`,
        solutionQuery: `DROP TRIGGER IF EXISTS trg_validar_telefono_pac;

DELIMITER //
CREATE TRIGGER trg_validar_telefono_pac
BEFORE INSERT ON PACIENTE
FOR EACH ROW
BEGIN
    IF LENGTH(NEW.telefono) <> 8 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El teléfono debe tener 8 dígitos.';
    END IF;
END //
DELIMITER ;`,
        expectedResultNote: 'Bloquea la inserción si el teléfono no cumple la validación.'
      }
    ]
  },
  {
    id: 9,
    slug: 'wb9-conectividad-bd',
    title: 'Workbook 9: Conectividad a Base de Datos',
    badgeText: 'WB9 • Node.js & Python',
    iconName: 'Network',
    description: 'Integración de conectores oficiales y arquitecturas de conexión entre MySQL, Node.js (mysql2, Express) y Python (mysql-connector, Streamlit, Pandas).',
    category: 'Integración & Seguridad',
    requiresSqlConsole: false,
    theory: [
      {
        title: '1. Conectividad JavaScript (Node.js + mysql2)',
        content: [
          'Node.js se comunica con MySQL a través del protocolo cliente/servidor TCP utilizando el driver mysql2 optimizado con Promises (async/await).'
        ],
        tables: {
          headers: ['Acción', 'Sintaxis Node.js (mysql2)', 'Descripción'],
          rows: [
            ['Pool de Conexiones', 'const pool = mysql.createPool({ host, user, database });', 'Crea conjunto administrado de sockets.'],
            ['Ejecutar Consulta', 'const [rows, fields] = await pool.query("SELECT * FROM MEDICO");', 'Ejecuta consulta SQL asíncrona.']
          ]
        },
        syntax: `// database.js (Node.js)
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'learning_db',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;`,
        codeExample: `// server.js (Express HTTP Server)
const express = require('express');
const pool = require('./database');
const app = express();

app.post('/api/sql', async (req, res) => {
    try {
        const [rows] = await pool.query(req.body.query);
        res.json({ success: true, rows });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});`
      },
      {
        title: '2. Conectividad Python (mysql-connector + Streamlit)',
        content: [
          'Python implementa la norma PEP 249 mediante el conector mysql-connector-python e interactúa con interfaces de análisis mediante Pandas y Streamlit.'
        ],
        syntax: `# database.py (Python)
import mysql.connector

def obtener_conexion():
    return mysql.connector.connect(
        host='localhost',
        user='root',
        password='',
        database='learning_db',
        port=3306
    )`,
        codeExample: `# app.py (Streamlit Dashboard)
import streamlit as st
import pandas as pd
from database import obtener_conexion

st.title("Consola SQL Python")
sql = st.text_area("Ingresa sentencia SQL:")
if st.button("Ejecutar"):
    conn = obtener_conexion()
    cursor = conn.cursor()
    cursor.execute(sql)
    df = pd.DataFrame(cursor.fetchall(), columns=cursor.column_names)
    st.dataframe(df)`
      }
    ],
    exercises: [] // Sin ejercicios prácticos SQL en las instrucciones
  },
  {
    id: 10,
    slug: 'wb10-gestion-usuarios',
    title: 'Workbook 10: Gestión de Usuarios',
    badgeText: 'WB10 • Seguridad SQL',
    iconName: 'ShieldCheck',
    description: 'Control de acceso, administración de usuarios (`CREATE USER`), privilegios DDL/DML (`GRANT`, `REVOKE`), Roles en MySQL 8.0+ y eliminación de cuentas.',
    category: 'Integración & Seguridad',
    requiresSqlConsole: true,
    theory: [
      {
        title: '1. Modelo de Usuarios y Privilegios en MySQL',
        content: [
          'En MySQL la cuenta de usuario se define por el par \'usuario\'@\'host\'. Permite control granular de permisos a nivel Global, de Base de Datos o de Tabla.'
        ],
        tables: {
          headers: ['Acción de Seguridad', 'Sintaxis SQL'],
          rows: [
            ['Crear usuario', 'CREATE USER \'nombre\'@\'host\' IDENTIFIED BY \'contraseña\';'],
            ['Otorgar privilegios', 'GRANT privilegios ON db.tabla TO \'nombre\'@\'host\';'],
            ['Revocar privilegios', 'REVOKE privilegios ON db.tabla FROM \'nombre\'@\'host\';'],
            ['Ver privilegios', 'SHOW GRANTS FOR \'nombre\'@\'host\';'],
            ['Eliminar usuario', 'DROP USER \'nombre\'@\'host\';']
          ]
        },
        syntax: '-- Ejemplo de Administración de Privilegios\nCREATE USER \'admin_hosp\'@\'localhost\' IDENTIFIED BY \'hosp2026\';\nGRANT ALL PRIVILEGES ON learning_db.HOSPITAL TO \'admin_hosp\'@\'localhost\';\nSHOW GRANTS FOR \'admin_hosp\'@\'localhost\';',
        codeExample: `SHOW GRANTS FOR CURRENT_USER();`
      }
    ],
    exercises: [
      {
        id: 'wb10-ex1',
        title: 'Seguridad: Crear usuario admin_hosp',
        description: 'Crea el usuario `admin_hosp` en `localhost` con contraseña `hosp2026`.',
        difficulty: 'Fácil',
        initialQuery: 'CREATE USER \'admin_hosp\'@\'localhost\' IDENTIFIED BY \'hosp2026\';',
        solutionQuery: 'CREATE USER \'admin_hosp\'@\'localhost\' IDENTIFIED BY \'hosp2026\';\nSELECT user, host FROM mysql.user WHERE user = \'admin_hosp\';',
        expectedResultNote: 'Crea el usuario en las tablas de sistema de MySQL.'
      },
      {
        id: 'wb10-ex2',
        title: 'Seguridad: Otorgar privilegios a admin_hosp sobre HOSPITAL',
        description: 'Otorga todos los privilegios sobre la tabla HOSPITAL al usuario `admin_hosp`.',
        difficulty: 'Intermedio',
        initialQuery: 'GRANT ALL PRIVILEGES ON learning_db.HOSPITAL TO \'admin_hosp\'@\'localhost\';',
        solutionQuery: 'GRANT ALL PRIVILEGES ON learning_db.HOSPITAL TO \'admin_hosp\'@\'localhost\';\nSHOW GRANTS FOR \'admin_hosp\'@\'localhost\';',
        expectedResultNote: 'Otorga los permisos y los muestra con SHOW GRANTS.'
      }
    ]
  }
];
