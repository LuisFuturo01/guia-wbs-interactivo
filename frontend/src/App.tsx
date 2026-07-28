import { useState, useEffect } from 'react';
import { WORKBOOKS_DATA } from './data/workbooksData';
import { Header } from './components/Header';
import { WorkbookNav } from './components/WorkbookNav';
import { TheoryView } from './components/TheoryView';
import { PracticeView } from './components/PracticeView';
import { Footer } from './components/Footer';
import './App.css';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeWorkbookId, setActiveWorkbookId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'teoria' | 'practica'>('teoria');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  const filteredWorkbooks = WORKBOOKS_DATA.filter((wb) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      wb.title.toLowerCase().includes(term) ||
      wb.description.toLowerCase().includes(term) ||
      wb.theory.some(
        (t) =>
          t.title.toLowerCase().includes(term) ||
          t.content.some((c) => c.toLowerCase().includes(term))
      )
    );
  });

  const activeWorkbook =
    WORKBOOKS_DATA.find((wb) => wb.id === activeWorkbookId) || WORKBOOKS_DATA[0];

  return (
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
          onSelectWorkbook={(id) => {
            setActiveWorkbookId(id);
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            setMobileMenuOpen(false);
          }}
          mobileMenuOpen={mobileMenuOpen}
        />

        <main className="content-area">
          {activeTab === 'teoria' ? (
            <TheoryView workbook={activeWorkbook} />
          ) : (
            <PracticeView workbook={activeWorkbook} />
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
