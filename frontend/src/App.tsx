import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar, ActiveModule } from './components/Navbar';
import { UsersPage } from './pages/UsersPage';
import { ProfilesPage } from './pages/ProfilesPage';
import { FunctionalitiesPage } from './pages/FunctionalitiesPage';

export function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('usuarios');

  return (
    <AppProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc' }}>
        <Navbar activeModule={activeModule} onSelectModule={setActiveModule} />

        <main className="container" style={{ flex: 1, paddingTop: '2rem', paddingBottom: '3rem' }}>
          {activeModule === 'usuarios' && <UsersPage />}
          {activeModule === 'perfis' && <ProfilesPage />}
          {activeModule === 'funcionalidades' && <FunctionalitiesPage />}
        </main>

        <footer
          style={{
            borderTop: '1px solid #e2e8f0',
            padding: '1.25rem 0',
            backgroundColor: '#ffffff',
            textAlign: 'center',
            color: '#64748b',
            fontSize: '0.85rem',
          }}
        >
          <div className="container">
            <p style={{ margin: 0 }}>
              CEUB — Seminário Web 2026 | Sistema em memória com nova identidade visual institucional{' '}
              <strong style={{ color: '#43054E' }}>#43054E</strong> e conformidade WCAG 2.1 AA.
            </p>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;
