import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar, ActiveModule } from './components/Navbar';
import { UsersPage } from './pages/UsersPage';
import { ProfilesPage } from './pages/ProfilesPage';
import { FunctionalitiesPage } from './pages/FunctionalitiesPage';
import { LoginPage } from './pages/LoginPage';

function AppContent() {
  const auth = useAuth();
  const [activeModule, setActiveModule] = useState<ActiveModule>('usuarios');
  const [skipAuth, setSkipAuth] = useState<boolean>(false);

  const showApp = auth.isAuthenticated || skipAuth;

  if (!showApp) {
    return (
      <LoginPage
        onSkip={() => setSkipAuth(true)}
        onSuccess={() => {/* AuthContext already updated; re-render happens automatically */}}
      />
    );
  }

  return (
    <AppProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc' }}>
        <Navbar
          activeModule={activeModule}
          onSelectModule={setActiveModule}
          userEmail={auth.isAuthenticated ? auth.user?.email : undefined}
          onLogout={auth.isAuthenticated ? auth.logout : undefined}
        />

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
              CEUB — Seminário Web 2026 | Integração com Backend NestJS —{' '}
              <strong style={{ color: '#43054E' }}>#43054E</strong> e conformidade WCAG 2.1 AA.
            </p>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
