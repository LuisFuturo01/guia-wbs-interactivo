-- Script de reinicio completo para la base de datos wb_hospital
-- Central Obrera de Base de Datos (COB)
-- NOTA: El endpoint /api/sql/reset-db elimina y recrea la BD antes de ejecutar este archivo.

-- 1. Tabla HOSPITAL
CREATE TABLE HOSPITAL (
    id_Hospital INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255)
);

-- 2. Tabla TELEFONO_HOSPITAL
CREATE TABLE TELEFONO_HOSPITAL (
    id_Hospital INT,
    id_telefono INT,
    telefono VARCHAR(20),
    PRIMARY KEY (id_Hospital, id_telefono),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital) ON DELETE CASCADE
);

-- 3. Tabla MEDICO
CREATE TABLE MEDICO (
    id_medico INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE,
    especialidad VARCHAR(100)
);

-- 4. Tabla TRABAJA
CREATE TABLE TRABAJA (
    id_Hospital INT,
    id_medico INT,
    PRIMARY KEY (id_Hospital, id_medico),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital) ON DELETE CASCADE,
    FOREIGN KEY (id_medico) REFERENCES MEDICO(id_medico) ON DELETE CASCADE
);

-- 5. Tabla PACIENTE
CREATE TABLE PACIENTE (
    id_paciente INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    ci VARCHAR(20) UNIQUE
);

-- 6. Tabla ATIENDE
CREATE TABLE ATIENDE (
    id_paciente INT,
    id_medico INT,
    fecha DATE,
    PRIMARY KEY (id_paciente, id_medico, fecha),
    FOREIGN KEY (id_paciente) REFERENCES PACIENTE(id_paciente) ON DELETE CASCADE,
    FOREIGN KEY (id_medico) REFERENCES MEDICO(id_medico) ON DELETE CASCADE
);

-- 7. Tabla INTERNADO
CREATE TABLE INTERNADO (
    id_Hospital INT,
    id_paciente INT,
    fecha DATE,
    PRIMARY KEY (id_Hospital, id_paciente, fecha),
    FOREIGN KEY (id_Hospital) REFERENCES HOSPITAL(id_Hospital) ON DELETE CASCADE,
    FOREIGN KEY (id_paciente) REFERENCES PACIENTE(id_paciente) ON DELETE CASCADE
);

-- INSERCIÓN DE DATOS INICIALES (DML)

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
(1, 1, '2211001'), (2, 1, '4411002'), (3, 1, '3311003'), (4, 1, '5211004'),
(5, 1, '2211005'), (6, 1, '2211006'), (7, 1, '6411007'), (8, 1, '4411008'),
(9, 1, '2811009'), (10, 1, '2211010'), (11, 1, '3311011'), (12, 1, '6211012'),
(13, 1, '6611013'), (14, 1, '4611014'), (15, 1, '8411015'), (16, 1, '2211016'),
(17, 1, '3311017'), (18, 1, '4411018'), (19, 1, '5211019'), (20, 1, '2811020');

INSERT INTO MEDICO (id_medico, nombre, direccion, telefono, ci, especialidad) VALUES
(1, 'Dr. Carlos Mendoza', 'Av. Saavedra #102', '77712345', '4829101', 'Cardiología'),
(2, 'Dra. Ana Maria Gutiérrez', 'Calle 21 de Calacoto', '72098765', '6102932', 'Pediatría'),
(3, 'Dr. Jorge Blanco', 'Av. Busch #450', '71543210', '9182733', 'Neurología'),
(4, 'Dra. Lucía Quispe', 'Zona Central #88', '76890123', '3849204', 'Medicina General'),
(5, 'Dr. Mario Vargas', 'Av. Heroínas #500', '78912345', '5930295', 'Traumatología'),
(6, 'Dra. Elena Ramos', 'Calle Ayacucho #12', '71239847', '2940196', 'Ginecología'),
(7, 'Dr. Roberto Fernández', 'Zona Miraflores #33', '70591827', '8493027', 'Oftalmología'),
(8, 'Dra. Patricia Siles', 'Av. América #890', '79102938', '1948208', 'Dermatología'),
(9, 'Dr. Gustavo Morales', 'Av. Blanco Galindo', '73029182', '7492019', 'Cirugía General'),
(10, 'Dra. Sofia Alarcón', 'Zona Sopocachi #200', '76483920', '6392010', 'Pediatría'),
(11, 'Dr. Fernando Medina', 'Calle Murillo #40', '75019283', '5029181', 'Cardiología'),
(12, 'Dra. Carmen Torrez', 'Av. Ballivián #15', '70192837', '4920192', 'Psiquiatría'),
(13, 'Dr. Javier Paredes', 'Zona San Pedro #66', '79402918', '3920193', 'Urología'),
(14, 'Dra. Gabriela Soliz', 'Av. Arce #1200', '78192039', '2910294', 'Endocrinología'),
(15, 'Dr. Hugo Mendoza', 'Av. Mariscal Santa Cruz', '77019283', '1920195', 'Gastroenterología'),
(16, 'Dra. Isabel Camacho', 'Zona Achumani #80', '76192837', '9019286', 'Neumología'),
(17, 'Dr. Sergio Roca', 'Av.Banzer Km 4', '75192837', '8019287', 'Oncología'),
(18, 'Dra. Beatriz Valdez', 'Calle España #10', '74192837', '7019288', 'Nefrología'),
(19, 'Dr. Alejandro Peña', 'Av. 6 de Marzo #44', '73192837', '6019289', 'Medicina General'),
(20, 'Dra. Valeria Cabrera', 'Zona Satélite #55', '72192837', '5019290', 'Pediatría');

INSERT INTO PACIENTE (id_paciente, nombre, direccion, telefono, ci) VALUES
(1, 'Juan Pérez', 'Zona Central, La Paz', '68912093', '4829102'),
(2, 'María Flores', 'Zona Ciudad Satélite, El Alto', '79102938', '6102938'),
(3, 'Pedro Mamani', 'Zona Miraflores, La Paz', '70594837', '9182736'),
(4, 'Rosa Choque', 'Av. Buenos Aires #300', '72910293', '3849205'),
(5, 'Carlos Guzmán', 'Zona Calacoto #12', '71029384', '5930296'),
(6, 'Lucía Terán', 'Av. América #44', '74019283', '2940197'),
(7, 'Miguel Ángel Condori', 'Zona Villa Fátima', '75029182', '8493028'),
(8, 'Andrea Benítez', 'Av. San Martín #80', '76039281', '1948209'),
(9, 'David Espinoza', 'Zona Sopocachi #150', '77049382', '7492020'),
(10, 'Natalia Justiniano', 'Equipetrol #40', '78059483', '6392011'),
(11, 'Jorge Luis Prado', 'Zona Senkata', '79069584', '5029182'),
(12, 'Verónica Siles', 'Av. Villazón #10', '70179685', '4920193'),
(13, 'Daniela Ortiz', 'Zona Obrajes #3', '71189786', '3920194'),
(14, 'Gonzalo Aguilar', 'Calle Loayza #99', '72199887', '2910295'),
(15, 'Silvia Romero', 'Av. Camacho #500', '73209988', '1920196'),
(16, 'Raúl Chávez', 'Zona Tembladerani', '74210089', '9019287'),
(17, 'Claudia Mendizábal', 'Urbarí #22', '75220190', '8019288'),
(18, 'Oscar Vaca', 'Zona Sarco #5', '76230291', '7019289'),
(19, 'Teresa Hurtado', 'Calle Potosí #18', '77240392', '6019290'),
(20, 'Enrique Soriano', 'Av. Blanco Galindo Km 2', '78250493', '5019291');

INSERT INTO TRABAJA (id_Hospital, id_medico) VALUES
(1, 1), (1, 4), (1, 10), (2, 2), (2, 5), (3, 3), (3, 17), (4, 19),
(5, 7), (5, 11), (6, 2), (6, 10), (7, 6), (8, 8), (9, 9), (9, 19),
(10, 14), (11, 17), (12, 12), (13, 13), (14, 15), (15, 16), (16, 1),
(17, 17), (18, 5), (19, 18), (20, 20);

INSERT INTO ATIENDE (id_paciente, id_medico, fecha) VALUES
(1, 1, '2026-06-10'), (2, 2, '2026-06-12'), (3, 3, '2026-06-15'), (4, 4, '2026-06-18'),
(5, 5, '2026-06-20'), (6, 6, '2026-06-22'), (7, 7, '2026-06-25'), (8, 8, '2026-06-28'),
(9, 9, '2026-07-01'), (10, 10, '2026-07-03'), (11, 11, '2026-07-05'), (12, 12, '2026-07-08'),
(13, 13, '2026-07-10'), (14, 14, '2026-07-12'), (15, 15, '2026-07-15'), (16, 16, '2026-07-18'),
(17, 17, '2026-07-20'), (18, 18, '2026-07-22'), (19, 19, '2026-07-25'), (20, 20, '2026-07-27');

INSERT INTO INTERNADO (id_Hospital, id_paciente, fecha) VALUES
(1, 1, '2026-06-11'), (2, 2, '2026-06-13'), (3, 3, '2026-06-16'), (5, 5, '2026-06-21'),
(6, 6, '2026-06-23'), (8, 8, '2026-06-29'), (9, 9, '2026-07-02'), (10, 10, '2026-07-04'),
(12, 12, '2026-07-09'), (16, 16, '2026-07-19'), (20, 20, '2026-07-28');
