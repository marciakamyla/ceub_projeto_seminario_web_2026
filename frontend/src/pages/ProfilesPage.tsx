import React from 'react';
import { useProfiles } from '../hooks/useProfiles';
import { ProfileFiltersBar } from '../components/profiles/ProfileFiltersBar';
import { ProfileList } from '../components/profiles/ProfileList';
import { ProfileForm } from '../components/profiles/ProfileForm';
import { DeleteProfileModal } from '../components/profiles/DeleteProfileModal';
import { Modal } from '../components/ui/Modal';

export const ProfilesPage: React.FC = () => {
  const {
    state,
    filteredProfiles,
    availableFunctionalities,
    dispatch,
    handleSaveProfile,
    handleDeleteProfile,
  } = useProfiles();

  return (
    <div className="profiles-page-container">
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
          Gestão de Perfis de Acesso
        </h1>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
          Módulo de administração de papéis e permissões com ciclo de vida em memória (React 18).
        </p>
      </div>

      {/* Banner de Notificação de Sucesso/Erro */}
      {state.notification && (
        <div
          role={state.notification.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          data-testid="profile-notification-banner"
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
      <ProfileFiltersBar
        filters={state.filters}
        totalCount={state.profiles.length}
        filteredCount={filteredProfiles.length}
        onSearchChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })}
        onStatusChange={(status) => dispatch({ type: 'SET_STATUS_FILTER', payload: status })}
        onAddNewProfile={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Tabela de Listagem de Perfis */}
      <ProfileList
        profiles={filteredProfiles}
        onEdit={(profile) => dispatch({ type: 'OPEN_EDIT', payload: profile })}
        onDelete={(profile) => dispatch({ type: 'OPEN_DELETE', payload: profile })}
        onAddNewProfile={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Modal de Formulário (Cadastro e Edição) */}
      <Modal
        isOpen={state.isFormOpen}
        onClose={() => dispatch({ type: 'CLOSE_FORM' })}
        title={state.editingProfile ? 'Editar Perfil de Acesso' : 'Cadastrar Novo Perfil'}
        titleId="profile-form-modal-title"
        maxWidth="640px"
      >
        <ProfileForm
          editingProfile={state.editingProfile}
          functionalities={availableFunctionalities}
          errors={state.formErrors}
          isSubmitting={state.isSubmitting}
          onSave={handleSaveProfile}
          onCancel={() => dispatch({ type: 'CLOSE_FORM' })}
        />
      </Modal>

      {/* Modal de Confirmação de Exclusão */}
      <DeleteProfileModal
        profile={state.profileToDelete}
        isOpen={Boolean(state.profileToDelete)}
        onClose={() => dispatch({ type: 'CLOSE_DELETE' })}
        onConfirm={handleDeleteProfile}
      />
    </div>
  );
};
