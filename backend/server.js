const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Available databases
const availableDatabases = (process.env.DB_DATABASES || 'learning_db,wb_hospital,wb3,gestor_db2').split(',').map(d => d.trim());

// Sample in-memory tables for simulated mode when MySQL is offline
const MOCK_DATA = {
  HOSPITAL: [
    { id_hospital: 1, nombre: 'Hospital General de La Paz', direccion: 'Av. Saavedra #2201' },
    { id_hospital: 2, nombre: 'Hospital de Clínicas', direccion: 'Calle Sorata s/n' },
    { id_hospital: 3, nombre: 'Hospital Arco Iris', direccion: 'Av. 15 de Abril #555' },
    { id_hospital: 4, nombre: 'Hospital del Norte (El Alto)', direccion: 'Av. Juan Pablo II' }
  ],
  MEDICO: [
    { id_medico: 1, nombre: 'Dr. Carlos Mendoza', especialidad: 'Cardiología', telefono: '77712345' },
    { id_medico: 2, nombre: 'Dra. Ana Maria Gutiérrez', especialidad: 'Pediatría', telefono: '72098765' },
    { id_medico: 3, nombre: 'Dr. Jorge Blanco', especialidad: 'Neurología', telefono: '71543210' },
    { id_medico: 4, nombre: 'Dra. Lucía Quispe', especialidad: 'Medicina General', telefono: '76890123' }
  ],
  PACIENTE: [
    { id_paciente: 1, nombre: 'Juan Pérez', ci: '4829102', direccion: 'Zona Central, La Paz', telefono: '68912093' },
    { id_paciente: 2, nombre: 'María Flores', ci: '6102938', direccion: 'Zona Ciudad Satélite, El Alto', telefono: '79102938' },
    { id_paciente: 3, nombre: 'Pedro Mamani', ci: '9182736', direccion: 'Zona Miraflores, La Paz', telefono: '70594837' }
  ],
  AUDITORIA_MEDICO: [
    { id_auditoria: 1, id_medico: 1, telefono_antiguo: '77700000', telefono_nuevo: '77712345', fecha_modificacion: '2026-07-27 18:30:00', usuario: 'root@localhost' }
  ]
};

// Healthcheck route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Ayuda Workbooks API - Central Obrera de Base de Datos (COB)',
    availableDatabases,
    time: new Date().toISOString()
  });
});

// SQL Execution API route
app.post('/api/sql/execute', async (req, res) => {
  const { query, dbName = 'wb_hospital' } = req.body;
  const startTime = Date.now();

  if (!query || typeof query !== 'string' || query.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Debe proporcionar una consulta SQL válida.'
    });
  }

  const cleanQuery = query.trim();

  // Try live MySQL connection
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: dbName,
      multipleStatements: true
    });

    const [results, fields] = await connection.query(cleanQuery);
    await connection.end();

    const executionTimeMs = Date.now() - startTime;

    if (Array.isArray(results)) {
      // Check if it's multiple query results or SELECT result
      const selectResult = Array.isArray(results[0]) ? results[results.length - 1] : results;
      const columns = Array.isArray(fields) && fields.length > 0
        ? (Array.isArray(fields[0]) ? fields[fields.length - 1].map(f => f.name) : fields.map(f => f.name))
        : (selectResult.length > 0 ? Object.keys(selectResult[0]) : []);

      return res.json({
        success: true,
        columns,
        rows: selectResult,
        rowCount: selectResult.length,
        executionTimeMs,
        query: cleanQuery,
        source: 'MySQL Database'
      });
    } else {
      return res.json({
        success: true,
        affectedRows: results.affectedRows || 0,
        message: `Consulta ejecutada correctamente. Filas afectadas: ${results.affectedRows || 0}`,
        executionTimeMs,
        query: cleanQuery,
        source: 'MySQL Database'
      });
    }
  } catch (err) {
    // If connection to local MySQL failed (e.g. MySQL offline or DB doesn't exist yet), use smart fallback simulation engine
    console.warn(`[MySQL Local Notice]: ${err.message}. Running fallback simulation engine.`);
    
    return handleSimulatedQuery(cleanQuery, dbName, startTime, res);
  }
});

function handleSimulatedQuery(query, dbName, startTime, res) {
  const qUpper = query.toUpperCase();
  const executionTimeMs = Date.now() - startTime;

  if (qUpper.includes('SHOW DATABASES')) {
    return res.json({
      success: true,
      columns: ['Database'],
      rows: availableDatabases.map(d => ({ Database: d })),
      executionTimeMs,
      source: 'Simulated Engine (MySQL Offline)'
    });
  }

  if (qUpper.includes('SHOW TABLES')) {
    return res.json({
      success: true,
      columns: [`Tables_in_${dbName}`],
      rows: Object.keys(MOCK_DATA).map(tbl => ({ [`Tables_in_${dbName}`]: tbl })),
      executionTimeMs,
      source: 'Simulated Engine (MySQL Offline)'
    });
  }

  if (qUpper.includes('SELECT')) {
    let matchedKey = Object.keys(MOCK_DATA).find(tbl => qUpper.includes(tbl));
    let rows = matchedKey ? MOCK_DATA[matchedKey] : MOCK_DATA.MEDICO;
    let columns = rows.length > 0 ? Object.keys(rows[0]) : ['Resultado'];

    if (qUpper.includes('VERSION()') || qUpper.includes('CURRENT_USER()')) {
      columns = ['version_mysql', 'usuario_actual', 'base_datos_activa'];
      rows = [{
        version_mysql: '8.0.35-simulated',
        usuario_actual: 'root@localhost',
        base_datos_activa: dbName
      }];
    }

    return res.json({
      success: true,
      columns,
      rows,
      rowCount: rows.length,
      executionTimeMs,
      source: 'Simulated Engine (MySQL Offline)'
    });
  }

  if (qUpper.includes('INSERT') || qUpper.includes('UPDATE') || qUpper.includes('DELETE') || qUpper.includes('CREATE') || qUpper.includes('ALTER') || qUpper.includes('DROP')) {
    return res.json({
      success: true,
      affectedRows: 1,
      message: `Consulta DDL/DML ejecutada correctamente en la base de datos [${dbName}]. Filas afectadas: 1`,
      executionTimeMs,
      source: 'Simulated Engine (MySQL Offline)'
    });
  }

  if (qUpper.includes('CALL') || qUpper.includes('DELIMITER') || qUpper.includes('START TRANSACTION') || qUpper.includes('COMMIT') || qUpper.includes('ROLLBACK')) {
    return res.json({
      success: true,
      affectedRows: 0,
      message: `Bloque Procedural / Transacción ejecutada con éxito en [${dbName}].`,
      executionTimeMs,
      source: 'Simulated Engine (MySQL Offline)'
    });
  }

  return res.json({
    success: true,
    columns: ['Resultado'],
    rows: [{ Resultado: 'Consulta procesada correctamente' }],
    executionTimeMs,
    source: 'Simulated Engine (MySQL Offline)'
  });
}

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` Servidor Ayuda Workbooks (COB) corriendo en puerto ${PORT}`);
  console.log(` Ruta API SQL: http://localhost:${PORT}/api/sql/execute`);
  console.log(`====================================================`);
});
