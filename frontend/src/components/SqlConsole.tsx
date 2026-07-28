import React, { useState, useEffect } from 'react';
import type { SqlQueryResult } from '../types/workbook';
import {
  Play,
  RotateCcw,
  Database,
  Table as TableIcon,
  Clock,
  CheckCircle,
  AlertOctagon,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  RefreshCw,
  Key,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';

interface SqlConsoleProps {
  initialQuery?: string;
  onQueryExecuted?: (result: SqlQueryResult) => void;
}

interface TableColumnSchema {
  name: string;
  type: string;
  nullable: string;
  key: string;
  default: string | null;
  extra?: string;
}

interface TableSchemaInfo {
  name: string;
  rowCount: number;
  columns: TableColumnSchema[];
}

const ROWS_PER_PAGE_OPTIONS = [5, 10, 15, 20, 50, 100, 200];
const CURRENT_DB_NAME = 'wb_hospital';
const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000';

function preprocessQuery(rawQuery: string): string {
  if (!rawQuery) return '';
  const lines = rawQuery.split(/\r?\n/);
  const filteredLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^DELIMITER\b/i.test(trimmed)) {
      continue;
    }
    let processed = line.replace(/END\s*(\/\/|\$\$)/gi, 'END;');
    processed = processed.replace(/SET\s+MESSAGE\s+TEXT\s*=/gi, 'SET MESSAGE_TEXT =');
    filteredLines.push(processed);
  }

  let result = filteredLines.join('\n').trim();
  if (/(\/\/|\$\$)$/.test(result)) {
    result = result.replace(/(\/\/|\$\$)$/, ';');
  }

  return result;
}

export const SqlConsole: React.FC<SqlConsoleProps> = ({ initialQuery = 'SELECT * FROM MEDICO;' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<'resultados' | 'tablas'>('resultados');

  const [queryResult, setQueryResult] = useState<SqlQueryResult | null>(null);
  const [schemaTables, setSchemaTables] = useState<TableSchemaInfo[]>([]);
  const [expandedTable, setExpandedTable] = useState<string | null>('MEDICO');
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const fetchSchema = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/sql/schema`);
      const data = await res.json();
      if (data.success && Array.isArray(data.tables)) {
        setSchemaTables(data.tables);
      }
    } catch (e) {
      console.warn('No se pudo cargar el esquema de tablas:', e);
    }
  };

  useEffect(() => {
    fetchSchema();
  }, []);

  const executeSql = async () => {
    const cleanQuery = preprocessQuery(query);
    if (!cleanQuery.trim()) return;

    setIsExecuting(true);
    setCurrentPage(1);

    try {
      const response = await fetch(`${API_BASE_URL}/api/sql/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: cleanQuery,
          dbName: CURRENT_DB_NAME,
        }),
      });

      const data: SqlQueryResult = await response.json();
      setQueryResult(data);
      if (data.success && (cleanQuery.toUpperCase().includes('CREATE') || cleanQuery.toUpperCase().includes('DROP') || cleanQuery.toUpperCase().includes('ALTER') || cleanQuery.toUpperCase().includes('INSERT') || cleanQuery.toUpperCase().includes('DELETE') || cleanQuery.toUpperCase().includes('TRUNCATE'))) {
        fetchSchema();
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido al conectar con el servidor backend Node.js.';
      setQueryResult({
        success: false,
        errno: 500,
        code: 'NETWORK_ERROR',
        sqlState: '08S01',
        sqlMessage: `Error de conexión HTTP: ${errorMessage}. Verifica que el servidor backend (node server.js) esté corriendo.`,
        message: `Error de conexión: ${errorMessage}`
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleResetDb = async () => {
    const confirmReset = window.confirm(
      '¿Estás seguro de que deseas REINICIAR la base de datos wb_hospital?\n\nSe borrarán todas las tablas modificadas y se restaurarán los esquemas y datos iniciales por defecto.'
    );

    if (!confirmReset) return;

    setIsResetting(true);
    setResetMessage(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/sql/reset-db`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.success) {
        setResetMessage(data.message);
        setQueryResult({
          success: true,
          message: data.message,
          affectedRows: 0
        });
        fetchSchema();
      } else {
        alert(`Error al reiniciar la base de datos: ${data.message}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error de conexión';
      alert(`No se pudo conectar con el servidor backend: ${msg}`);
    } finally {
      setIsResetting(false);
      setTimeout(() => setResetMessage(null), 5000);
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
          <span className="toolbar-label font-bold text-white">Consola SQL</span>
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
            onClick={handleResetDb}
            disabled={isResetting}
            className="console-btn danger"
            title="Borra todas las tablas y restaura el estado inicial"
          >
            <RefreshCw size={14} className={isResetting ? 'animate-spin' : ''} />
            {isResetting ? 'Reiniciando...' : 'Reiniciar BD'}
          </button>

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

      {resetMessage && (
        <div className="reset-alert-banner">
          <CheckCircle size={18} />
          <span>{resetMessage}</span>
        </div>
      )}

      {/* SQL Editor Area */}
      <div className="editor-wrapper">
        <div className="editor-header">
          <span>Editor de Consultas</span>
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

      {/* Result Tabs Bar */}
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
          <Layers size={16} /> Tablas y Atributos {schemaTables.length > 0 && `(${schemaTables.length})`}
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
                <p>Haz clic en <strong>Ejecutar</strong> para procesar la consulta SQL en <code>{CURRENT_DB_NAME}</code>.</p>
              </div>
            ) : !queryResult.success ? (
              /* phpMyAdmin Styled Error Box */
              <div className="phpmyadmin-error-box">
                <div className="phpmyadmin-error-header">
                  <AlertOctagon size={20} className="error-header-icon" />
                  <span className="error-number-tag">
                    #{queryResult.errno ? queryResult.errno : 'SQL'}
                  </span>
                  <span className="error-title-text">
                    {queryResult.code || 'MySQL Query Error'}
                  </span>
                  {queryResult.sqlState && (
                    <span className="sqlstate-tag">SQLSTATE: {queryResult.sqlState}</span>
                  )}
                </div>
                <div className="phpmyadmin-error-body">
                  <p className="error-msg-content">
                    {queryResult.sqlMessage || queryResult.message}
                  </p>
                  {queryResult.query && (
                    <div className="failed-query-snippet">
                      <span className="failed-label">Consulta enviada:</span>
                      <code>{queryResult.query}</code>
                    </div>
                  )}
                  {queryResult.errno === 1146 && (
                    <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed rgba(255, 255, 255, 0.2)', fontSize: '0.85rem', color: '#fbbf24' }}>
                      💡 <strong>Sugerencia:</strong> Si la tabla fue eliminada o modificada en un ejercicio anterior, puedes presionar el botón <strong>Reiniciar BD</strong> en la barra superior para restaurar todas las tablas iniciales de <code>{CURRENT_DB_NAME}</code>.
                    </div>
                  )}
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
                    <span>Consulta ejecutada correctamente. La consulta no retornó filas (0 registros).</span>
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
          <div className="tables-schema-inspector">
            <div className="inspector-header">
              <h3 className="schema-title">Estructura del Esquema [{CURRENT_DB_NAME}]</h3>
              <button onClick={fetchSchema} className="refresh-schema-btn" title="Actualizar esquema de tablas">
                <RefreshCw size={14} /> Actualizar Esquema
              </button>
            </div>

            {schemaTables.length === 0 ? (
              <div className="empty-schema-state">
                <Info size={28} />
                <p>No se encontraron tablas en <code>{CURRENT_DB_NAME}</code> o la base de datos está vacía.</p>
                <button onClick={handleResetDb} className="console-btn primary small">
                  Restaurar Tablas por Defecto
                </button>
              </div>
            ) : (
              <div className="tables-accordion-list">
                {schemaTables.map((tbl) => {
                  const isExpanded = expandedTable === tbl.name;
                  return (
                    <div key={tbl.name} className={`table-schema-card ${isExpanded ? 'open' : ''}`}>
                      <div
                        className="table-schema-card-header"
                        onClick={() => setExpandedTable(isExpanded ? null : tbl.name)}
                      >
                        <div className="table-title-group">
                          <TableIcon size={18} className="text-accent" />
                          <strong className="table-name">{tbl.name}</strong>
                          <span className="row-count-badge">{tbl.rowCount} filas</span>
                          <span className="cols-count-badge">{tbl.columns.length} atributos</span>
                        </div>

                        <div className="table-actions-group">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuery(`SELECT * FROM ${tbl.name};`);
                              setActiveConsoleTab('resultados');
                            }}
                            className="quick-select-btn"
                            title={`Cargar SELECT * FROM ${tbl.name}`}
                          >
                            <Play size={13} /> Consultar
                          </button>
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="attributes-container">
                          <table className="attributes-table">
                            <thead>
                              <tr>
                                <th>Campo / Atributo</th>
                                <th>Tipo de Dato</th>
                                <th>Llave / Restricción</th>
                                <th>Nulo (NULL)</th>
                                <th>Valor por Defecto</th>
                              </tr>
                            </thead>
                            <tbody>
                              {tbl.columns.map((col) => (
                                <tr key={col.name}>
                                  <td className="col-name-td">
                                    <code>{col.name}</code>
                                  </td>
                                  <td className="col-type-td">{col.type}</td>
                                  <td className="col-key-td">
                                    {col.key === 'PRI' ? (
                                      <span className="key-badge primary-key">
                                        <Key size={11} /> PK (PRIMARY)
                                      </span>
                                    ) : col.key === 'MUL' ? (
                                      <span className="key-badge foreign-key">FK (FOREIGN)</span>
                                    ) : col.key === 'UNI' ? (
                                      <span className="key-badge unique-key">UQ (UNIQUE)</span>
                                    ) : (
                                      <span className="text-muted">-</span>
                                    )}
                                  </td>
                                  <td className="col-null-td">
                                    {col.nullable === 'YES' ? (
                                      <span className="null-yes">Sí</span>
                                    ) : (
                                      <span className="null-no">No</span>
                                    )}
                                  </td>
                                  <td className="col-default-td">
                                    {col.default !== null ? <code>{col.default}</code> : <span className="text-muted">Ninguno</span>}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
