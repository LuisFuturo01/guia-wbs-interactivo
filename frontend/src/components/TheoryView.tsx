import React, { useState } from 'react';
import type { WorkbookData } from '../types/workbook';
import { BookOpen, Copy, Check, Info, Code, Table as TableIcon } from 'lucide-react';

interface TheoryViewProps {
  workbook: WorkbookData;
}

export const TheoryView: React.FC<TheoryViewProps> = ({ workbook }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="theory-container">
      <div className="theory-header-banner">
        <div className="badge-pill">{workbook.badgeText}</div>
        <h1 className="theory-title">{workbook.title}</h1>
        <p className="theory-desc">{workbook.description}</p>
      </div>

      <div className="sections-wrapper">
        {workbook.theory.map((section, idx) => (
          <article key={idx} className="theory-card">
            <h2 className="section-title">
              <BookOpen size={20} className="text-accent" />
              {section.title}
            </h2>

            {section.content.map((paragraph, pIdx) => (
              <p key={pIdx} className="section-paragraph">
                {paragraph}
              </p>
            ))}

            {section.keyPoints && section.keyPoints.length > 0 && (
              <div className="key-points-box">
                <div className="key-points-title">
                  <Info size={16} /> Puntos Clave & Reglas
                </div>
                <ul className="key-points-list">
                  {section.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx}>{kp}</li>
                  ))}
                </ul>
              </div>
            )}

            {section.tables && (
              <div className="table-container">
                <div className="table-caption">
                  <TableIcon size={16} /> Resumen Estructurado
                </div>
                <table className="custom-table">
                  <thead>
                    <tr>
                      {section.tables.headers.map((h, hIdx) => (
                        <th key={hIdx}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.tables.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.syntax && (
              <div className="code-box">
                <div className="code-box-header">
                  <div className="code-label">
                    <Code size={16} /> Sintaxis Standard
                  </div>
                  <button
                    onClick={() => handleCopy(section.syntax!, idx * 10)}
                    className="copy-btn"
                  >
                    {copiedIndex === idx * 10 ? (
                      <>
                        <Check size={14} /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copiar Sintaxis
                      </>
                    )}
                  </button>
                </div>
                <pre className="code-content">{section.syntax}</pre>
              </div>
            )}

            {section.codeExample && (
              <div className="code-box secondary">
                <div className="code-box-header">
                  <div className="code-label">
                    <Code size={16} /> Ejemplo de Aplicación
                  </div>
                  <button
                    onClick={() => handleCopy(section.codeExample!, idx * 10 + 1)}
                    className="copy-btn"
                  >
                    {copiedIndex === idx * 10 + 1 ? (
                      <>
                        <Check size={14} /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copiar Ejemplo
                      </>
                    )}
                  </button>
                </div>
                <pre className="code-content">{section.codeExample}</pre>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
