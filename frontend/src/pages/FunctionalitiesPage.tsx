import React from 'react';
import { useFunctionalities } from '../hooks/useFunctionalities';
import { FunctionalityFiltersBar } from '../components/functionalities/FunctionalityFiltersBar';
import { FunctionalityList } from '../components/functionalities/FunctionalityList';
import { FunctionalityForm } from '../components/functionalities/FunctionalityForm';
import { DeleteFunctionalityModal } from '../components/functionalities/DeleteFunctionalityModal';
import { Modal } from '../components/ui/Modal';

export const FunctionalitiesPage: React.FC = () => {
  const {
    state,
    filteredFunctionalities,
    availableModules,
    dispatch,
    handleSaveFunctionality,
    handleDeleteFunctionality,
  } = useFunctionalities();

  return (
    <div className="functionalities-page-container">
      {/* Cabeçalho da Página */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h1
          style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2rem)',
            fontWeight: 800,
            color: '#1e293b',
            margin: '0 0 0.5rem 0',
          }}
        >
          Gestão de Funcionalidades
        </h1>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
          Módulo de administração de permissões do sistema integrado ao catálogo de Perfis e Usuários.
        </p>
      </div>

      {/* Banner de Notificação de Sucesso/Erro */}
      {state.notification && (
        <div
          role={state.notification.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          data-testid="func-notification-banner"
          style={{
            backgroundColor: state.notification.type === 'error' ? '#fef2f2' : '#ecfdf5',
            border: `1px solid ${state.notification.type === 'error' ? '#fecdd3' : '#a7f3d0'}`,
            color: state.notification.type === 'error' ? '#b91c1c' : '#047857',
            padding: '1rem 1.25rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i className="material-icons" aria-hidden="true" style={{ fontSize: '20px' }}>
              {state.notification.type === 'error' ? 'error' : 'check_circle'}
            </i>
            <span style={{ fontWeight: 600 }}>{state.notification.message}</span>
          </div>

          <button
            type="button"
            onClick={() => dispatch({ type: 'CLEAR_NOTIFICATION' })}
            aria-label="Fechar notificação"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              padding: '4px',
              display: 'inline-flex',
            }}
          >
            <i className="material-icons" style={{ fontSize: '18px' }}>close</i>
          </button>
        </div>
      )}

      {/* Barra de Filtros e Pesquisa */}
      <FunctionalityFiltersBar
        filters={state.filters}
        availableModules={availableModules}
        totalCount={state.functionalities.length}
        filteredCount={filteredFunctionalities.length}
        onSearchChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })}
        onStatusChange={(status) => dispatch({ type: 'SET_STATUS_FILTER', payload: status })}
        onModuleChange={(modulo) => dispatch({ type: 'SET_MODULE_FILTER', payload: modulo })}
        onAddNewFunctionality={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Tabela de Listagem de Funcionalidades */}
      <FunctionalityList
        functionalities={filteredFunctionalities}
        onEdit={(func) => dispatch({ type: 'OPEN_EDIT', payload: func })}
        onDelete={(func) => dispatch({ type: 'OPEN_DELETE', payload: func })}
        onAddNewFunctionality={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Modal de Formulário (Cadastro e Edição) */}
      <Modal
        isOpen={state.isFormOpen}
        onClose={() => dispatch({ type: 'CLOSE_FORM' })}
        title={state.editingFunctionality ? 'Editar Funcionalidade' : 'Cadastrar Nova Funcionalidade'}
        titleId="func-form-modal-title"
        maxWidth="600px"
      >
        <FunctionalityForm
          editingFunctionality={state.editingFunctionality}
          availableModules={availableModules}
          errors={state.formErrors}
          isSubmitting={state.isSubmitting}
          onSave={handleSaveFunctionality}
          onCancel={() => dispatch({ type: 'CLOSE_FORM' })}
        />
      </Modal>

      {/* Modal de Confirmação de Exclusão */}
      <DeleteFunctionalityModal
        functionality={state.functionalityToDelete}
        isOpen={Boolean(state.functionalityToDelete)}
        onClose={() => dispatch({ type: 'CLOSE_DELETE' })}
        onConfirm={handleDeleteFunctionality}
      />
    </div>
  );
};
