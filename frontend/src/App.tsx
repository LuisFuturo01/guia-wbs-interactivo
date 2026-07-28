import { useState, useEffect } from 'react';
import { WORKBOOKS_DATA } from './data/workbooksData';
import { Header } from './components/Header';
import { WorkbookNav } from './components/WorkbookNav';
import { TheoryView } from './components/TheoryView';
import { PracticeView } from './components/PracticeView';
import { Footer } from './components/Footer';
import './App.css';

function parseRouteFromUrl(): { wbId: number; tab: 'teoria' | 'practica' } {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase().replace('#', '');
  const combined = `${path} ${hash}`;

  const match = combined.match(/wb[-_]?(\d+)/i);
  let wbId = 1;
  if (match && match[1]) {
    const parsed = parseInt(match[1], 10);
    if (parsed >= 1 && parsed <= 10) {
      wbId = parsed;
    }
  }

  let tab: 'teoria' | 'practica' = 'teoria';
  if (combined.includes('practica')) {
    tab = 'practica';
  }

  return { wbId, tab };
}

function updateBrowserUrl(wbId: number, tab: 'teoria' | 'practica') {
  const targetWb = WORKBOOKS_DATA.find((w) => w.id === wbId);
  const hasExercises = Boolean(targetWb?.exercises && targetWb.exercises.length > 0);
  const effectiveTab = hasExercises ? tab : 'teoria';

  const newHash = effectiveTab === 'practica' ? `#/wb${wbId}/practica` : `#/wb${wbId}`;

  if (window.location.hash !== newHash) {
    window.history.pushState({ wbId, tab: effectiveTab }, '', newHash);
  }
}

export function App() {
  const initialRoute = parseRouteFromUrl();
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeWorkbookId, setActiveWorkbookId] = useState<number>(initialRoute.wbId);
  const [activeTab, setActiveTab] = useState<'teoria' | 'practica'>(initialRoute.tab);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashFading, setSplashFading] = useState<boolean>(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setSplashFading(true);
    }, 1700); // Iniciar desvanecido suave a los 1.7s

    const timer2 = setTimeout(() => {
      setShowSplash(false);
    }, 2100); // Remover del DOM a los 2.1s

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // Sync state when user uses browser back / forward buttons or modifies URL hash
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromUrl();
      setActiveWorkbookId(route.wbId);
      setActiveTab(route.tab);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const filteredWorkbooks = WORKBOOKS_DATA.filter((wb) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      wb.title.toLowerCase().includes(term) ||
      wb.description.toLowerCase().includes(term) ||
      wb.theory.some(
        (t) =>
          t.title.toLowerCase().includes(term) ||
          t.content.some((c) => c.toLowerCase().includes(term)) ||
          t.keyPoints?.some((k) => k.toLowerCase().includes(term)) ||
          t.syntax?.toLowerCase().includes(term) ||
          t.codeExample?.toLowerCase().includes(term)
      )
    );
  });

  // Automatically keep activeWorkbookId valid if filteredWorkbooks changes
  useEffect(() => {
    if (searchTerm.trim() && filteredWorkbooks.length > 0) {
      if (!filteredWorkbooks.some((w) => w.id === activeWorkbookId)) {
        const firstId = filteredWorkbooks[0].id;
        setActiveWorkbookId(firstId);
        updateBrowserUrl(firstId, activeTab);
      }
    }
  }, [searchTerm, filteredWorkbooks, activeWorkbookId, activeTab]);

  const activeWorkbook =
    WORKBOOKS_DATA.find((wb) => wb.id === activeWorkbookId) || WORKBOOKS_DATA[0];

  const hasExercises = Boolean(activeWorkbook.exercises && activeWorkbook.exercises.length > 0);

  const handleSelectWorkbook = (id: number) => {
    setActiveWorkbookId(id);
    const targetWb = WORKBOOKS_DATA.find((w) => w.id === id);
    const targetHasExercises = Boolean(targetWb?.exercises && targetWb.exercises.length > 0);
    const nextTab = targetHasExercises ? activeTab : 'teoria';

    if (!targetHasExercises) {
      setActiveTab('teoria');
    }

    updateBrowserUrl(id, nextTab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: 'teoria' | 'practica') => {
    const nextTab = (tab === 'practica' && !hasExercises) ? 'teoria' : tab;
    setActiveTab(nextTab);
    updateBrowserUrl(activeWorkbookId, nextTab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {showSplash && (
        <div className={`splash-screen-overlay ${splashFading ? 'fade-out' : ''}`}>
          <div className="splash-card">
            <div className="splash-logo-wrapper">
              <img src="/logo.png" alt="" className="splash-logo-shadow-layer" aria-hidden="true" />
              <div className="splash-logo-circle">
                <img src="/logo.png" alt="Logo COB" className="splash-logo-img" />
              </div>
              <div className="splash-glow-ring"></div>
            </div>
            <div className="splash-text-group">
              <h1 className="splash-main-title">CENTRAL OBRERA DE BASE DE DATOS</h1>
              <div className="splash-group-badge">GRUPO 2</div>
            </div>
            <div className="splash-progress-bar">
              <div className="splash-progress-fill"></div>
            </div>
          </div>
        </div>
      )}

      <div className={`app-root ${darkMode ? 'dark-theme' : 'light-theme'}`}>

      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      <div className="main-layout container mx-auto">
        <WorkbookNav
          workbooks={filteredWorkbooks}
          activeWorkbookId={activeWorkbookId}
          onSelectWorkbook={handleSelectWorkbook}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          mobileMenuOpen={mobileMenuOpen}
        />

        <main className="content-area">
          {activeTab === 'teoria' || !hasExercises ? (
            <TheoryView workbook={activeWorkbook} searchTerm={searchTerm} />
          ) : (
            <PracticeView workbook={activeWorkbook} />
          )}
        </main>
      </div>

      <Footer />
    </div>
  </>
);
}

export default App;
