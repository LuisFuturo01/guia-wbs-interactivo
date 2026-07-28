import React from 'react';
import type { WorkbookData } from '../types/workbook';
import {
  Server,
  DatabaseBackup,
  Table,
  Code2,
  Cpu,
  ListOrdered,
  GitCommit,
  Zap,
  Network,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  BookOpen,
  SearchX
} from 'lucide-react';

interface WorkbookNavProps {
  workbooks: WorkbookData[];
  activeWorkbookId: number;
  onSelectWorkbook: (id: number) => void;
  activeTab: 'teoria' | 'practica';
  onSelectTab: (tab: 'teoria' | 'practica') => void;
  mobileMenuOpen?: boolean;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Server,
  DatabaseBackup,
  Table,
  Code2,
  Cpu,
  ListOrdered,
  GitCommit,
  Zap,
  Network,
  ShieldCheck,
};

export const WorkbookNav: React.FC<WorkbookNavProps> = ({
  workbooks,
  activeWorkbookId,
  onSelectWorkbook,
  activeTab,
  onSelectTab,
  mobileMenuOpen = false,
}) => {
  const activeWb = workbooks.find((w) => w.id === activeWorkbookId) || workbooks[0] || null;
  const hasExercises = Boolean(activeWb?.exercises && activeWb.exercises.length > 0);

  return (
    <aside className={`nav-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      <div className="nav-header">
        <div className="nav-header-title">Guía de Workbooks</div>
        <div className="nav-header-sub">10 Módulos BD</div>
      </div>

      <div className="nav-list">
        {workbooks.length === 0 ? (
          <div className="nav-empty-search">
            <SearchX size={24} className="text-muted mb-2" />
            <p>No se encontraron temas o workbooks con ese criterio.</p>
          </div>
        ) : (
          workbooks.map((wb) => {
            const IconComponent = ICON_MAP[wb.iconName] || Server;
            const isActive = wb.id === activeWorkbookId;

            return (
              <button
                key={wb.id}
                onClick={() => onSelectWorkbook(wb.id)}
                className={`wb-nav-btn ${isActive ? 'active' : ''}`}
              >
                <div className="wb-icon-container">
                  <IconComponent size={18} />
                </div>
                <div className="wb-nav-info">
                  <span className="wb-nav-badge">{wb.badgeText}</span>
                  <span className="wb-nav-title">{wb.title.replace(/^Workbook \d+: /, '')}</span>
                </div>
                {wb.requiresSqlConsole && (
                  <span title="Soporta Consola SQL Interactiva">
                    <Terminal size={14} className="sql-indicator" />
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Sub-tab view switcher (Teoría vs Práctica) */}
      <div className="mode-tab-bar">
        <button
          onClick={() => onSelectTab('teoria')}
          className={`mode-tab-btn ${activeTab === 'teoria' ? 'active' : ''}`}
        >
          <CheckCircle2 size={15} />
          <span>Teoría</span>
        </button>

        {hasExercises ? (
          <button
            onClick={() => onSelectTab('practica')}
            className={`mode-tab-btn ${activeTab === 'practica' ? 'active' : ''}`}
          >
            <Terminal size={15} />
            <span>Práctica SQL</span>
          </button>
        ) : (
          <div className="no-practice-badge">
            <BookOpen size={13} />
            <span>Guía Teórica</span>
          </div>
        )}
      </div>
    </aside>
  );
};
