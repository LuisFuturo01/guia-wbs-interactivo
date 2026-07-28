import React from 'react';
import { Database, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.png" alt="Logo COB" className="footer-logo-img" />
            <span>Ayuda Workbooks</span>
          </div>
        </div>

        <div className="footer-credits">
          <div className="cob-badge">
            <ShieldCheck size={18} className="text-emerald-400" />
            <div>
              <span className="cob-label">PROYECTO OFICIAL</span>
              <div className="cob-name">Central Obrera de Base de Datos (COB)</div>
            </div>
          </div>
          <p className="copyright-text">
            Desarrollado con <Heart size={14} className="inline text-rose-500 mx-1" /> para la UMSA - BASE DE DATOS 2 © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};
