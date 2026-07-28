import React, { useState, useEffect } from 'react';
import type { WorkbookData, Exercise } from '../types/workbook';
import { SqlConsole } from './SqlConsole';
import { Terminal, CheckCircle2, Eye, EyeOff, Sparkles, HelpCircle, Code2, Layers } from 'lucide-react';

interface PracticeViewProps {
  workbook: WorkbookData;
}

export const PracticeView: React.FC<PracticeViewProps> = ({ workbook }) => {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    workbook.exercises[0]?.id || ''
  );
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [activeConsoleQuery, setActiveConsoleQuery] = useState<string>(
    workbook.exercises[0]?.initialQuery || workbook.exercises[0]?.solutionQuery || 'SELECT * FROM MEDICO;'
  );
  const [mobileView, setMobileView] = useState<'both' | 'exercise' | 'console'>('both');

  // Synchronize exercise state whenever the active workbook changes
  useEffect(() => {
    if (workbook.exercises && workbook.exercises.length > 0) {
      const firstEx = workbook.exercises[0];
      setSelectedExerciseId(firstEx.id);
      setShowSolution(false);
      setActiveConsoleQuery(firstEx.initialQuery || firstEx.solutionQuery || 'SELECT * FROM MEDICO;');
    }
  }, [workbook.id, workbook.exercises]);

  const activeExercise =
    workbook.exercises.find((ex) => ex.id === selectedExerciseId) || workbook.exercises[0];

  const handleSelectExercise = (ex: Exercise) => {
    setSelectedExerciseId(ex.id);
    setShowSolution(false);
    setActiveConsoleQuery(ex.initialQuery || ex.solutionQuery);
  };

  const handleLoadQueryToConsole = (queryToLoad: string) => {
    setActiveConsoleQuery(queryToLoad);
    // Switch to console view on mobile automatically if clicked
    if (window.innerWidth <= 1024) {
      setMobileView('console');
    }
  };

  return (
    <div className="practice-container">
      {/* Top Banner */}
      <div className="practice-header">
        <div className="practice-header-main">
          <div className="badge-pill accent">
            <Terminal size={14} /> Práctica de Consola SQL
          </div>
          <h1 className="practice-title">Práctica: {workbook.title}</h1>
        </div>

        {/* Mobile View Switcher (Only visible on small screens) */}
        <div className="mobile-view-switcher">
          <button
            onClick={() => setMobileView('exercise')}
            className={`mobile-switch-btn ${mobileView === 'exercise' ? 'active' : ''}`}
          >
            <HelpCircle size={15} /> Ejercicios
          </button>
          <button
            onClick={() => setMobileView('console')}
            className={`mobile-switch-btn ${mobileView === 'console' ? 'active' : ''}`}
          >
            <Code2 size={15} /> Consola SQL
          </button>
        </div>
      </div>

      {/* Exercise Pill Navigator */}
      <div className="exercise-pills-bar">
        <span className="pills-label">
          <Layers size={15} /> Seleccionar Ejercicio:
        </span>
        <div className="pills-list">
          {workbook.exercises.map((ex, index) => {
            const isSelected = ex.id === activeExercise?.id;
            return (
              <button
                key={ex.id}
                onClick={() => handleSelectExercise(ex)}
                className={`exercise-pill-btn ${isSelected ? 'active' : ''}`}
              >
                <span>#{index + 1} {ex.title}</span>
                <span className={`diff-dot ${ex.difficulty.toLowerCase()}`} title={ex.difficulty} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual Panel Workspace (Side-by-Side on Desktop, Responsive on Mobile) */}
      <div className="practice-workspace-grid">
        {/* Left Column: Active Exercise Instructions */}
        <div className={`exercise-panel ${mobileView === 'console' ? 'mobile-hidden' : ''}`}>
          {activeExercise && (
            <div className="exercise-card-panel">
              <div className="panel-header">
                <div className="panel-header-title">
                  <span className="exercise-num-badge">Ejercicio</span>
                  <span className={`difficulty-tag ${activeExercise.difficulty.toLowerCase()}`}>
                    {activeExercise.difficulty}
                  </span>
                </div>

                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className="toggle-solution-btn"
                >
                  {showSolution ? <EyeOff size={15} /> : <Eye size={15} />}
                  {showSolution ? 'Ocultar' : 'Ver Solución'}
                </button>
              </div>

              <h2 className="panel-title">{activeExercise.title}</h2>
              <p className="panel-desc">{activeExercise.description}</p>

              {activeExercise.expectedResultNote && (
                <div className="expected-note-box">
                  <HelpCircle size={16} className="text-accent flex-shrink-0" />
                  <div>
                    <strong>Resultado Esperado:</strong>
                    <p className="expected-text">{activeExercise.expectedResultNote}</p>
                  </div>
                </div>
              )}

              {showSolution ? (
                <div className="solution-box">
                  <div className="solution-header">
                    <Sparkles size={16} className="text-amber-400" />
                    <span>Consulta SQL de Solución</span>
                  </div>
                  <pre className="solution-code">{activeExercise.solutionQuery}</pre>
                  <button
                    onClick={() => handleLoadQueryToConsole(activeExercise.solutionQuery)}
                    className="load-solution-btn"
                  >
                    <CheckCircle2 size={14} /> Cargar en la Consola
                  </button>
                </div>
              ) : (
                <div className="initial-query-box">
                  <div className="initial-query-header">
                    <Code2 size={15} className="text-muted" />
                    <span>Plantilla Inicial</span>
                  </div>
                  <pre className="initial-code">{activeExercise.initialQuery || activeExercise.solutionQuery}</pre>
                  <button
                    onClick={() => handleLoadQueryToConsole(activeExercise.initialQuery || activeExercise.solutionQuery)}
                    className="load-solution-btn secondary"
                  >
                    <CheckCircle2 size={14} /> Cargar Plantilla
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Live SQL Console */}
        <div className={`console-panel ${mobileView === 'exercise' ? 'mobile-hidden' : ''}`}>
          <SqlConsole
            key={`${activeExercise?.id || workbook.id}-${activeConsoleQuery}`}
            initialQuery={activeConsoleQuery}
          />
        </div>
      </div>
    </div>
  );
};
