import React, { useId } from 'react';
import { ProfileFilters, ProfileStatus } from '../../types/profile';
import { MaterializeButton } from '../MaterializeButton';

interface ProfileFiltersBarProps {
  filters: ProfileFilters;
  totalCount: number;
  filteredCount: number;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: 'todos' | ProfileStatus) => void;
  onAddNewProfile: () => void;
}

export const ProfileFiltersBar: React.FC<ProfileFiltersBarProps> = ({
  filters,
  totalCount,
  filteredCount,
  onSearchChange,
  onStatusChange,
  onAddNewProfile,
}) => {
  const searchId = useId();

  return (
    <div
      className="card-theme"
      style={{
        padding: '1.25rem',
        marginBottom: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Linha Superior: Campo de Pesquisa e Botão Novo Perfil */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 280px', position: 'relative' }}>
            <label
              htmlFor={searchId}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#475569',
                marginBottom: '0.25rem',
              }}
            >
              Pesquisar Perfil (Nome ou Descrição)
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <i
                className="material-icons"
                style={{
                  position: 'absolute',
                  left: '12px',
                  color: '#94a3b8',
                  pointerEvents: 'none',
                }}
              >
                search
              </i>
              <input
                id={searchId}
                type="search"
                value={filters.search}
                placeholder="Buscar por nome ou descrição do perfil..."
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Pesquisar perfis"
                style={{
                  width: '100%',
                  height: '42px',
                  paddingLeft: '40px',
                  paddingRight: '12px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>
          </div>

          <div style={{ alignSelf: 'flex-end' }}>
            <MaterializeButton
              type="button"
              variant="primary"
              size="medium"
              onClick={onAddNewProfile}
              data-testid="add-profile-btn"
            >
              <i className="material-icons" style={{ marginRight: '6px', fontSize: '1.2rem' }}>add</i>
              Novo Perfil
            </MaterializeButton>
          </div>
        </div>

        {/* Linha Inferior: Filtros de Status e Contador */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
            paddingTop: '0.75rem',
            borderTop: '1px solid #f1f5f9',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
            role="group"
            aria-label="Filtrar perfis por status"
          >
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', marginRight: '0.25rem' }}>
              Status:
            </span>

            {(['todos', 'ativo', 'inativo'] as const).map((statusOption) => {
              const isSelected = filters.status === statusOption;
              const label =
                statusOption === 'todos' ? 'Todos' : statusOption === 'ativo' ? 'Ativos' : 'Inativos';

              return (
                <button
                  key={statusOption}
                  type="button"
                  data-testid={`profile-filter-${statusOption}`}
                  aria-pressed={isSelected}
                  onClick={() => onStatusChange(statusOption)}
                  style={{
                    padding: '0.35rem 0.85rem',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    border: isSelected ? '1px solid #43054E' : '1px solid #cbd5e1',
                    backgroundColor: isSelected ? '#43054E' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div style={{ fontSize: '0.85rem', color: '#64748b' }} aria-live="polite">
            Exibindo <strong>{filteredCount}</strong> de <strong>{totalCount}</strong> perfis
          </div>
        </div>
      </div>
    </div>
  );
};
