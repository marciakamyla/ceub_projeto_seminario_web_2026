import React, { useId } from 'react';
import { FunctionalityFilters, FunctionalityStatus } from '../../types/functionality';
import { MaterializeButton } from '../MaterializeButton';

interface FunctionalityFiltersBarProps {
  filters: FunctionalityFilters;
  availableModules: string[];
  totalCount: number;
  filteredCount: number;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: 'todos' | FunctionalityStatus) => void;
  onModuleChange: (modulo: string) => void;
  onAddNewFunctionality: () => void;
}

export const FunctionalityFiltersBar: React.FC<FunctionalityFiltersBarProps> = ({
  filters,
  availableModules,
  totalCount,
  filteredCount,
  onSearchChange,
  onStatusChange,
  onModuleChange,
  onAddNewFunctionality,
}) => {
  const searchId = useId();
  const moduleId = useId();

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
        {/* Linha Superior: Pesquisa, Seletor de Módulo e Botão Adicionar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 240px', position: 'relative' }}>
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
              Pesquisar Funcionalidade (Nome, Descrição ou Módulo)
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
                placeholder="Buscar por nome, descrição ou módulo..."
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Pesquisar funcionalidades"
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

          <div style={{ flex: '0 1 200px' }}>
            <label
              htmlFor={moduleId}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#475569',
                marginBottom: '0.25rem',
              }}
            >
              Filtrar por Módulo
            </label>
            <select
              id={moduleId}
              value={filters.modulo}
              onChange={(e) => onModuleChange(e.target.value)}
              className="browser-default custom-select"
              aria-label="Filtrar por módulo"
              style={{
                width: '100%',
                height: '42px',
                padding: '0 0.5rem',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                fontSize: '0.85rem',
                color: '#1e293b',
              }}
            >
              <option value="todos">Todos os Módulos</option>
              {availableModules.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>
          </div>

          <div>
            <MaterializeButton
              type="button"
              variant="primary"
              size="medium"
              onClick={onAddNewFunctionality}
              data-testid="add-functionality-btn"
            >
              <i className="material-icons" style={{ marginRight: '6px', fontSize: '1.2rem' }}>add</i>
              Nova Funcionalidade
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
            aria-label="Filtrar funcionalidades por status"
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
                  data-testid={`func-filter-${statusOption}`}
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
            Exibindo <strong>{filteredCount}</strong> de <strong>{totalCount}</strong> funcionalidades
          </div>
        </div>
      </div>
    </div>
  );
};
