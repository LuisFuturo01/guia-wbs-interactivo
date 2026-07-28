const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/**
 * Splits SQL text into individual executable statements,
 * preserving compound BEGIN...END blocks for Triggers, Functions, and Procedures,
 * and normalizing MySQL syntax quirks (e.g. MESSAGE_TEXT, DELIMITER removal, cloud host replacement).
 */
function splitSqlStatements(sqlText) {
  let cleaned = sqlText.trim();

  // Strip client DELIMITER commands (e.g. DELIMITER //, DELIMITER $$, DELIMITER ;)
  cleaned = cleaned.replace(/^\s*DELIMITER\s+\S+/gmi, '');
  cleaned = cleaned.replace(/DELIMITER\s+\S+/gmi, '');
  cleaned = cleaned.replace(/END\s*(\/\/|\$\$)/gmi, 'END;');

  // Auto-correct common syntax typo "SET MESSAGE TEXT =" to "SET MESSAGE_TEXT =" required by MySQL/MariaDB
  cleaned = cleaned.replace(/SET\s+MESSAGE\s+TEXT\s*=/gi, 'SET MESSAGE_TEXT =');

  // Cloud Host Substitution:
  // If deployed to a remote cloud database (DB_HOST != localhost/127.0.0.1),
  // seamlessly replace @'localhost' or @"localhost" in user queries (e.g. CREATE USER, GRANT)
  // with the target DB_HOST or '%' so queries execute without host mismatch errors.
  const configuredHost = process.env.DB_HOST || 'localhost';
  const forceHostReplace = process.env.FORCE_HOST_REPLACE === 'true';

  if (forceHostReplace || (configuredHost !== 'localhost' && configuredHost !== '127.0.0.1')) {
    const targetHost = process.env.DB_USER_HOST_TARGET || (configuredHost !== 'localhost' ? configuredHost : '%');
    cleaned = cleaned.replace(/@\s*['"]localhost['"]/gi, `@'${targetHost}'`);
  }

  const statements = [];
  const lines = cleaned.split(/\r?\n/);
  let currentStmt = [];
  let inBeginEndBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (/\bBEGIN\b/i.test(trimmed)) {
      inBeginEndBlock = true;
    }

    currentStmt.push(line);

    if (inBeginEndBlock) {
      if (/\bEND;?\s*$/i.test(trimmed)) {
        inBeginEndBlock = false;
        statements.push(currentStmt.join('\n'));
        currentStmt = [];
      }
    } else {
      if (trimmed.endsWith(';')) {
        statements.push(currentStmt.join('\n'));
        currentStmt = [];
      }
    }
  }

  if (currentStmt.length > 0) {
    statements.push(currentStmt.join('\n'));
  }

  return statements.map(s => s.trim()).filter(s => s.length > 0);
}

// Healthcheck route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Ayuda Workbooks API - Central Obrera de Base de Datos (COB)',
    database: process.env.DB_NAME || 'wb_hospital',
    host: process.env.DB_HOST || 'localhost',
    time: new Date().toISOString()
  });
});

// Reset Database API route
app.post('/api/sql/reset-db', async (req, res) => {
  const targetDb = process.env.DB_NAME || 'wb_hospital';
  const sqlFilePath = path.join(__dirname, 'database', 'wb_hospital.sql');

  try {
    if (!fs.existsSync(sqlFilePath)) {
      return res.status(404).json({
        success: false,
        message: 'No se encontró el archivo de restauración wb_hospital.sql en el servidor.'
      });
    }

    const resetSql = fs.readFileSync(sqlFilePath, 'utf8');

    // Connect directly to the target database — no DROP DATABASE needed
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: targetDb,
      multipleStatements: true
    });

    // Get the MariaDB data directory for corruption recovery
    const [datadirRows] = await connection.query('SELECT @@datadir AS datadir');
    const datadir = datadirRows[0]?.datadir || '';
    const dbFolder = datadir ? path.join(datadir, targetDb) : '';

    await connection.query('SET FOREIGN_KEY_CHECKS = 0');

    // Drop all triggers first to avoid dependency issues
    try {
      const [triggers] = await connection.query(
        'SELECT TRIGGER_NAME FROM INFORMATION_SCHEMA.TRIGGERS WHERE TRIGGER_SCHEMA = ?',
        [targetDb]
      );
      for (const trg of triggers) {
        try { await connection.query(`DROP TRIGGER IF EXISTS \`${trg.TRIGGER_NAME}\``); } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }

    // Drop all functions and procedures
    try {
      const [routines] = await connection.query(
        "SELECT ROUTINE_NAME, ROUTINE_TYPE FROM INFORMATION_SCHEMA.ROUTINES WHERE ROUTINE_SCHEMA = ?",
        [targetDb]
      );
      for (const r of routines) {
        try { await connection.query(`DROP ${r.ROUTINE_TYPE} IF EXISTS \`${r.ROUTINE_NAME}\``); } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }

    // Collect all table names (known + any extra the user may have created)
    const knownTables = ['INTERNADO', 'ATIENDE', 'TRABAJA', 'TELEFONO_HOSPITAL', 'PACIENTE', 'MEDICO', 'HOSPITAL'];
    let existingTables = [];
    try {
      const [tablesResult] = await connection.query('SHOW TABLES');
      const tableKey = `Tables_in_${targetDb}`;
      existingTables = tablesResult.map(t => t[tableKey]).filter(Boolean);
    } catch (e) { /* ignore */ }

    const allTables = [...new Set([...knownTables, ...existingTables])];

    // Drop each table individually, handling corrupted ones
    for (const tableName of allTables) {
      try {
        await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``);
      } catch (dropErr) {
        // If table is corrupted (#1932), physically remove its .ibd/.frm files and retry
        if (dbFolder) {
          const variants = [tableName, tableName.toLowerCase(), tableName.toUpperCase()];
          for (const name of variants) {
            for (const ext of ['.ibd', '.frm']) {
              const filePath = path.join(dbFolder, name + ext);
              try { if (fs.existsSync(filePath)) fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
            }
          }
          // Retry the drop after removing files
          try { await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``); } catch (e) { /* ignore */ }
        }
      }
    }

    // Clean any remaining orphaned .ibd/.frm files in the data folder
    if (dbFolder && fs.existsSync(dbFolder)) {
      try {
        const files = fs.readdirSync(dbFolder);
        for (const file of files) {
          if (file.endsWith('.ibd') || file.endsWith('.frm')) {
            try { fs.unlinkSync(path.join(dbFolder, file)); } catch (e) { /* ignore */ }
          }
        }
      } catch (e) { /* ignore */ }
    }

    await connection.query('SET FOREIGN_KEY_CHECKS = 1');

    // Run the clean DDL + DML script to recreate all tables and data
    await connection.query(resetSql);
    await connection.end();

    return res.json({
      success: true,
      message: `¡La base de datos [${targetDb}] ha sido reiniciada con éxito! Se recrearon las 7 tablas con todos los datos por defecto.`
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: `Error al reiniciar la base de datos: ${err.message}`
    });
  }
});

// Schema & Attributes Inspection API route
app.get('/api/sql/schema', async (req, res) => {
  const targetDb = process.env.DB_NAME || 'wb_hospital';

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: targetDb
    });

    // Query tables
    const [tablesResult] = await connection.query(`SHOW TABLES FROM \`${targetDb}\``);
    const tableKey = `Tables_in_${targetDb}`;
    const tableNames = Array.isArray(tablesResult) ? tablesResult.map(t => t[tableKey]).filter(Boolean) : [];

    const tables = [];

    for (const tableName of tableNames) {
      // Get column details
      const [columnsResult] = await connection.query(
        `SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, COLUMN_KEY, COLUMN_DEFAULT, EXTRA
         FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
         ORDER BY ORDINAL_POSITION`,
        [targetDb, tableName]
      );

      // Get count
      let rowCount = 0;
      try {
        const [countRes] = await connection.query(`SELECT COUNT(*) AS total FROM \`${tableName}\``);
        rowCount = countRes[0]?.total || 0;
      } catch (cErr) {
        rowCount = 0;
      }

      tables.push({
        name: tableName,
        rowCount,
        columns: (columnsResult || []).map(col => ({
          name: col.COLUMN_NAME,
          type: col.DATA_TYPE,
          nullable: col.IS_NULLABLE,
          key: col.COLUMN_KEY,
          default: col.COLUMN_DEFAULT,
          extra: col.EXTRA
        }))
      });
    }

    await connection.end();

    return res.json({
      success: true,
      database: targetDb,
      tables
    });
  } catch (err) {
    return res.json({
      success: false,
      database: targetDb,
      message: `No se pudo obtener el esquema: ${err.message}`,
      tables: []
    });
  }
});

// SQL Execution API route - Strictly executes real MySQL queries
app.post('/api/sql/execute', async (req, res) => {
  const { query, dbName } = req.body;
  const startTime = Date.now();

  if (!query || typeof query !== 'string' || query.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Debe proporcionar una consulta SQL válida.',
      code: 'EMPTY_QUERY'
    });
  }

  const rawCleanQuery = query.trim();
  const statements = splitSqlStatements(rawCleanQuery);
  const targetDb = dbName || process.env.DB_NAME || 'wb_hospital';

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: targetDb,
      multipleStatements: true
    });

    let lastResult = null;
    let lastFields = null;
    let totalAffectedRows = 0;

    for (const stmt of statements) {
      if (!stmt) continue;
      const [resObj, fieldsObj] = await connection.query(stmt);
      lastResult = resObj;
      lastFields = fieldsObj;
      if (resObj && typeof resObj === 'object' && 'affectedRows' in resObj) {
        totalAffectedRows += resObj.affectedRows || 0;
      }
    }

    await connection.end();

    const executionTimeMs = Date.now() - startTime;

    if (Array.isArray(lastResult)) {
      const selectResult = Array.isArray(lastResult[0]) ? lastResult[lastResult.length - 1] : lastResult;
      const columns = Array.isArray(lastFields) && lastFields.length > 0
        ? (Array.isArray(lastFields[0]) ? lastFields[lastFields.length - 1].map(f => f.name) : lastFields.map(f => f.name))
        : (selectResult.length > 0 ? Object.keys(selectResult[0]) : []);

      return res.json({
        success: true,
        columns,
        rows: selectResult,
        rowCount: selectResult.length,
        executionTimeMs,
        query: rawCleanQuery
      });
    } else {
      return res.json({
        success: true,
        affectedRows: totalAffectedRows,
        message: `Consulta(s) ejecutada(s) correctamente. Sentencias procesadas: ${statements.length}`,
        executionTimeMs,
        query: rawCleanQuery
      });
    }
  } catch (err) {
    const executionTimeMs = Date.now() - startTime;
    return res.json({
      success: false,
      errno: err.errno || 1000,
      code: err.code || 'ER_SQL_ERROR',
      sqlState: err.sqlState || '42000',
      sqlMessage: err.sqlMessage || err.message,
      message: `Error #${err.errno || 'SQL'}: ${err.sqlMessage || err.message}`,
      executionTimeMs,
      query: rawCleanQuery
    });
  }
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` Servidor Ayuda Workbooks (COB) corriendo en puerto ${PORT}`);
  console.log(` Ruta API SQL: http://localhost:${PORT}/api/sql/execute`);
  console.log(` Base de datos: ${process.env.DB_NAME || 'wb_hospital'}`);
  console.log(` Host BD: ${process.env.DB_HOST || 'localhost'}`);
  console.log(`====================================================`);
});
