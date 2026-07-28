import React, { useState } from 'react';
import { Search, Moon, Sun, ShieldCheck, Menu, X, Info } from 'lucide-react';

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
  const [mobileInfoOpen, setMobileInfoOpen] = useState<boolean>(false);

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

          <div
            onClick={() => setMobileInfoOpen(!mobileInfoOpen)}
            className="logo-badge cursor-pointer"
            title="Tocar para ver/ocultar información del proyecto"
          >
            <div className="header-logo-wrapper">
              <img src="/logo.png" alt="" className="header-logo-shadow-layer" aria-hidden="true" />
              <div className="header-logo-circle">
                <img src="/logo.png" alt="Logo COB" className="header-logo-img" />
              </div>
            </div>
            <span className="mobile-info-indicator" aria-hidden="true">
              <Info size={10} />
            </span>
          </div>

          <div className={`brand-info-box ${mobileInfoOpen ? 'mobile-visible' : ''}`}>
            <div className="brand-title">
              Ayuda Workbooks
            </div>
            <div className="team-credit">
              <ShieldCheck size={14} className="team-icon" />
              <span>
                <span className="team-credit-prefix">Desarrollado por: </span>
                <strong>Central Obrera de Base de Datos (COB)</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="header-right">
          <div className="search-wrapper">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="Buscar teoría o guía..."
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
