import React, { useState, useEffect } from 'react';
import type { SqlQueryResult } from '../types/workbook';
import {
  Play,
  RotateCcw,
  Database,
  Table as TableIcon,
  Clock,
  CheckCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles
} from 'lucide-react';

interface SqlConsoleProps {
  initialQuery?: string;
  onQueryExecuted?: (result: SqlQueryResult) => void;
}

const DB_OPTIONS = ['learning_db', 'wb_hospital', 'wb3', 'gestor_db2', 'information_schema'];
const ROWS_PER_PAGE_OPTIONS = [5, 10, 15, 20, 50, 100, 200];

export const SqlConsole: React.FC<SqlConsoleProps> = ({ initialQuery = 'SELECT * FROM MEDICO;' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [dbName, setDbName] = useState('learning_db');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<'resultados' | 'tablas'>('resultados');

  const [queryResult, setQueryResult] = useState<SqlQueryResult | null>(null);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const executeSql = async () => {
    if (!query.trim()) return;

    setIsExecuting(true);
    setCurrentPage(1);

    try {
      const response = await fetch('http://localhost:5000/api/sql/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          dbName,
        }),
      });

      const data: SqlQueryResult = await response.json();
      setQueryResult(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido al conectar con el servidor backend Node.js.';
      setQueryResult({
        success: false,
        message: `Error de red/servidor: ${errorMessage}. Asegúrate de que el backend Express está corriendo en http://localhost:5000.`,
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleFormatSql = () => {
    const formatted = query
      .replace(/\s+/g, ' ')
      .replace(/SELECT /gi, 'SELECT\n  ')
      .replace(/ FROM /gi, '\nFROM\n  ')
      .replace(/ WHERE /gi, '\nWHERE\n  ')
      .replace(/ ORDER BY /gi, '\nORDER BY\n  ')
      .replace(/ GROUP BY /gi, '\nGROUP BY\n  ')
      .replace(/ JOIN /gi, '\nJOIN ');
    setQuery(formatted);
  };

  const totalRows = queryResult?.rows ? queryResult.rows.length : 0;
  const totalPages = Math.max(1, Math.ceil(totalRows / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalRows);
  const currentRows = queryResult?.rows ? queryResult.rows.slice(startIndex, endIndex) : [];

  return (
    <div className="sql-console-wrapper">
      {/* Console Header Bar */}
      <div className="console-toolbar">
        <div className="toolbar-group">
          <Database size={18} className="text-accent" />
          <span className="toolbar-label">Base de Datos:</span>
          <select
            value={dbName}
            onChange={(e) => setDbName(e.target.value)}
            className="console-select"
          >
            {DB_OPTIONS.map((db) => (
              <option key={db} value={db}>
                {db}
              </option>
            ))}
          </select>
          <span className="free-access-tag">Acceso Libre</span>
        </div>

        <div className="toolbar-group">
          <span className="toolbar-label">Mostrar:</span>
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="console-select small"
          >
            {ROWS_PER_PAGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt} filas
              </option>
            ))}
          </select>

          <button
            onClick={handleFormatSql}
            className="console-btn secondary"
            title="Formatear consulta SQL"
          >
            <Sparkles size={15} /> Formatear
          </button>

          <button
            onClick={() => setQuery('')}
            className="console-btn secondary"
            title="Limpiar editor"
          >
            <RotateCcw size={15} /> Limpiar
          </button>

          <button
            onClick={executeSql}
            disabled={isExecuting}
            className="console-btn primary"
          >
            <Play size={16} /> {isExecuting ? 'Ejecutando...' : 'Ejecutar'}
          </button>
        </div>
      </div>

      {/* SQL Editor Area */}
      <div className="editor-wrapper">
        <div className="editor-header">
          <span>Consola SQL (MySQL 8.0 / Express Engine)</span>
          <span className="editor-shortcut">Shift + Enter o clic en Ejecutar</span>
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe tu consulta SQL aquí... (Ej: SELECT * FROM MEDICO;)"
          spellCheck={false}
          className="sql-textarea"
          rows={6}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.shiftKey) {
              e.preventDefault();
              executeSql();
            }
          }}
        />
      </div>

      {/* Result Tabs Bar (Historial removed) */}
      <div className="console-tabs">
        <button
          onClick={() => setActiveConsoleTab('resultados')}
          className={`console-tab-btn ${activeConsoleTab === 'resultados' ? 'active' : ''}`}
        >
          <TableIcon size={16} /> Resultados
          {queryResult?.rows?.length !== undefined && (
            <span className="tab-badge">{queryResult.rows.length}</span>
          )}
        </button>

        <button
          onClick={() => setActiveConsoleTab('tablas')}
          className={`console-tab-btn ${activeConsoleTab === 'tablas' ? 'active' : ''}`}
        >
          <Layers size={16} /> Tablas Disponibles
        </button>

        {queryResult?.executionTimeMs !== undefined && (
          <div className="execution-time-tag">
            <Clock size={14} /> Tiempo: {queryResult.executionTimeMs} ms
          </div>
        )}
      </div>

      {/* Tab Output Views */}
      <div className="console-output-area">
        {activeConsoleTab === 'resultados' && (
          <div>
            {!queryResult ? (
              <div className="empty-state">
                <TableIcon size={36} className="text-muted" />
                <p>Haz clic en <strong>Ejecutar</strong> para procesar la consulta SQL.</p>
              </div>
            ) : !queryResult.success ? (
              <div className="alert-box error">
                <AlertTriangle size={20} className="alert-icon" />
                <div>
                  <strong>Error en la consulta SQL:</strong>
                  <p>{queryResult.message}</p>
                </div>
              </div>
            ) : queryResult.affectedRows !== undefined ? (
              <div className="alert-box success">
                <CheckCircle size={20} className="alert-icon" />
                <div>
                  <strong>{queryResult.message || 'Consulta ejecutada correctamente.'}</strong>
                </div>
              </div>
            ) : (
              <div>
                {currentRows.length === 0 ? (
                  <div className="alert-box info">
                    <CheckCircle size={18} />
                    <span>Consulta ejecutada correctamente. No se encontraron registros en el rango seleccionado.</span>
                  </div>
                ) : (
                  <>
                    <div className="table-responsive">
                      <table className="results-grid">
                        <thead>
                          <tr>
                            <th className="row-num-col">#</th>
                            {queryResult.columns?.map((col) => (
                              <th key={col}>{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {currentRows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="row-num-col">{startIndex + rIdx + 1}</td>
                              {queryResult.columns?.map((col) => (
                                <td key={col}>
                                  {row[col] !== null && row[col] !== undefined
                                    ? String(row[col])
                                    : <span className="null-tag">NULL</span>}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {totalRows > rowsPerPage && (
                      <div className="pagination-bar">
                        <button
                          disabled={currentPage <= 1}
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          className="page-btn"
                        >
                          <ChevronLeft size={16} /> Anterior
                        </button>
                        <span className="pagination-info">
                          Mostrando {startIndex + 1} - {endIndex} de {totalRows} registros (Página {currentPage} de {totalPages})
                        </span>
                        <button
                          disabled={currentPage >= totalPages}
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          className="page-btn"
                        >
                          Siguiente <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {activeConsoleTab === 'tablas' && (
          <div className="tables-schema-view">
            <h3 className="schema-title">Estructura de la Base de Datos [{dbName}]</h3>
            <div className="schema-grid">
              {['HOSPITAL', 'MEDICO', 'PACIENTE', 'TRABAJA', 'ATIENDE', 'INTERNADO', 'AUDITORIA_MEDICO'].map((tbl) => (
                <div key={tbl} className="schema-card" onClick={() => setQuery(`SELECT * FROM ${tbl};`)}>
                  <div className="schema-card-header">
                    <TableIcon size={16} /> <strong>{tbl}</strong>
                  </div>
                  <div className="schema-card-body">
                    <span>Haga clic para consultar <code>SELECT * FROM {tbl}</code></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
