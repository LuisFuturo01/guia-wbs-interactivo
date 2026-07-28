import React, { useState } from 'react';
import type { WorkbookData } from '../types/workbook';
import { BookOpen, Copy, Check, Info, Code, Table as TableIcon, Layers, ImageIcon, SearchX } from 'lucide-react';

interface TheoryViewProps {
  workbook: WorkbookData;
  searchTerm?: string;
}

export const TheoryView: React.FC<TheoryViewProps> = ({ workbook, searchTerm = '' }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const term = searchTerm.trim().toLowerCase();

  const filteredTheory = workbook.theory.filter((sec) => {
    if (!term) return true;
    return (
      sec.title.toLowerCase().includes(term) ||
      sec.content.some((c) => c.toLowerCase().includes(term)) ||
      sec.keyPoints?.some((k) => k.toLowerCase().includes(term)) ||
      sec.steps?.some((s) => s.title.toLowerCase().includes(term) || s.description.toLowerCase().includes(term)) ||
      sec.syntax?.toLowerCase().includes(term) ||
      sec.codeExample?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="theory-container">
      <div className="theory-header-banner">
        <div className="badge-pill">{workbook.badgeText}</div>
        <h1 className="theory-title">{workbook.title}</h1>
        <p className="theory-desc">{workbook.description}</p>
      </div>

      <div className="sections-wrapper">
        {filteredTheory.length === 0 ? (
          <div className="no-theory-search-results">
            <SearchX size={32} className="text-muted" />
            <h3>No se encontraron secciones teóricas</h3>
            <p>No hay coincidencias para "<strong>{searchTerm}</strong>" dentro de {workbook.badgeText}.</p>
          </div>
        ) : (
          filteredTheory.map((section, idx) => (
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

              {section.steps && section.steps.length > 0 && (
                <div className="steps-list-container">
                  <div className="steps-header-title">
                    <Layers size={16} className="text-accent" /> Guía Paso a Paso
                  </div>
                  <div className="steps-grid">
                    {section.steps.map((step) => {
                      const imgFileName = step.image ? step.image.split('/').pop() || step.image : '';

                      return (
                        <div key={step.stepNumber} className="step-card">
                          <div className="step-card-header">
                            <span className="step-number-badge">Paso {step.stepNumber}</span>
                            <h3 className="step-card-title">{step.title}</h3>
                          </div>
                          <p className="step-card-desc">{step.description}</p>

                          {step.image && (
                            <div className="step-img-box">
                              <img
                                src={step.image}
                                alt={step.title}
                                className="step-img"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                  const parent = target.parentElement;
                                  if (parent && !parent.querySelector('.img-placeholder')) {
                                    const placeholder = document.createElement('div');
                                    placeholder.className = 'img-placeholder';
                                    placeholder.innerHTML = `<span class="placeholder-text"><i class="img-icon">🖼️</i> Captura: <code>${imgFileName}</code> (Esperando imagen en public/img/)</span>`;
                                    parent.appendChild(placeholder);
                                  }
                                }}
                              />
                              <span className="step-img-caption">
                                <ImageIcon size={13} /> {step.title} — <code>{imgFileName}</code>
                              </span>
                            </div>
                          )}

                          {step.note && (
                            <div className="step-note-box">
                              <strong>Nota:</strong> {step.note}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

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
          ))
        )}
      </div>
    </div>
  );
};
