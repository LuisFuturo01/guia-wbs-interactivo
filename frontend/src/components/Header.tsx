import React from 'react';
import { Database, Search, Moon, Sun, ShieldCheck, Menu, X } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  searchTerm,
  onSearchChange,
  mobileMenuOpen,
  onToggleMobileMenu,
}) => {
  return (
    <header className="header-container">
      <div className="header-content">
        <div className="header-left">
          <button
            onClick={onToggleMobileMenu}
            className="mobile-menu-btn"
            aria-label="Abrir menú de workbooks"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="logo-badge">
            <Database className="logo-icon" size={24} />
          </div>
          <div>
            <div className="brand-title">
              Ayuda Workbooks
              <span className="version-tag">Taller BD</span>
            </div>
            <div className="team-credit">
              <ShieldCheck size={14} className="team-icon" />
              <span>Desarrollado por: <strong>Central Obrera de Base de Datos (COB)</strong></span>
            </div>
          </div>
        </div>

        <div className="header-right">
          <div className="search-wrapper">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="Buscar teoría o WB..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
          </div>

          <button
            onClick={onToggleDarkMode}
            className="theme-toggle-btn"
            title={darkMode ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
