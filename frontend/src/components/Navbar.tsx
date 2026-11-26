import React from 'react';

export type ActiveModule = 'usuarios' | 'perfis' | 'funcionalidades';

interface NavbarProps {
  activeModule?: ActiveModule;
  onSelectModule?: (module: ActiveModule) => void;
  userEmail?: string;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeModule = 'usuarios',
  onSelectModule,
  userEmail,
  onLogout,
}) => {
  return (
    <nav role="navigation" aria-label="Navegação Principal">
      <div className="nav-wrapper container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" className="brand-logo" aria-label="Seminário Web 2026 - Início" style={{ position: 'static' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>CEUB</span>
          <span className="hide-on-small-only" style={{ fontSize: '1rem', fontWeight: 400, opacity: 0.9, marginLeft: '6px' }}>
            | Seminário Web 2026
          </span>
        </a>

        {onSelectModule && (
          <ul
            className="right"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              margin: 0,
              listStyle: 'none',
              flexWrap: 'wrap',
            }}
          >
            <li>
              <button
                type="button"
                onClick={() => onSelectModule('usuarios')}
                data-testid="nav-users"
                aria-current={activeModule === 'usuarios' ? 'page' : undefined}
                style={{
                  background: activeModule === 'usuarios' ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: activeModule === 'usuarios' ? 700 : 500,
                  fontSize: '0.85rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <i className="material-icons" style={{ fontSize: '17px' }}>people</i>
                Usuários
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectModule('perfis')}
                data-testid="nav-profiles"
                aria-current={activeModule === 'perfis' ? 'page' : undefined}
                style={{
                  background: activeModule === 'perfis' ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: activeModule === 'perfis' ? 700 : 500,
                  fontSize: '0.85rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <i className="material-icons" style={{ fontSize: '17px' }}>badge</i>
                Perfis
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectModule('funcionalidades')}
                data-testid="nav-functionalities"
                aria-current={activeModule === 'funcionalidades' ? 'page' : undefined}
                style={{
                  background: activeModule === 'funcionalidades' ? 'rgba(255, 255, 255, 0.25)' : 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: activeModule === 'funcionalidades' ? 700 : 500,
                  fontSize: '0.85rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <i className="material-icons" style={{ fontSize: '17px' }}>extension</i>
                Funcionalidades
              </button>
            </li>
            {onLogout && (
              <li style={{ marginLeft: '0.5rem', borderLeft: '1px solid rgba(255,255,255,0.3)', paddingLeft: '0.5rem' }}>
                {userEmail && (
                  <span
                    style={{
                      color: 'rgba(255,255,255,0.75)',
                      fontSize: '0.78rem',
                      marginRight: '0.4rem',
                      display: 'none',
                    }}
                    className="hide-on-small-only"
                  >
                    {userEmail}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  data-testid="btn-logout"
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.4)',
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    padding: '0.3rem 0.7rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'background-color 0.15s ease',
                  }}
                  aria-label="Sair da conta"
                >
                  <i className="material-icons" style={{ fontSize: '16px' }}>logout</i>
                  Sair
                </button>
              </li>
            )}
          </ul>
        )}
      </div>
    </nav>
  );
};
