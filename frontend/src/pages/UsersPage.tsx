import React from 'react';
import { useUsers } from '../hooks/useUsers';
import { UserFiltersBar } from '../components/users/UserFiltersBar';
import { UserList } from '../components/users/UserList';
import { UserForm } from '../components/users/UserForm';
import { DeleteConfirmModal } from '../components/users/DeleteConfirmModal';
import { Modal } from '../components/ui/Modal';

export const UsersPage: React.FC = () => {
  const {
    state,
    filteredUsers,
    profiles,
    dispatch,
    handleSaveUser,
    handleDeleteUser,
  } = useUsers();

  return (
    <div className="users-page-container">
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
          Gestão de Usuários
        </h1>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
          Módulo de administração com gerenciamento de estado em memória (React 18) e estilo Materialize CSS.
        </p>
      </div>

      {/* Banner de Notificação de Sucesso/Erro */}
      {state.notification && (
        <div
          role={state.notification.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          data-testid="notification-banner"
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
      <UserFiltersBar
        filters={state.filters}
        totalCount={state.users.length}
        filteredCount={filteredUsers.length}
        onSearchChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })}
        onStatusChange={(status) => dispatch({ type: 'SET_STATUS_FILTER', payload: status })}
        onAddNewUser={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Tabela de Listagem de Usuários */}
      <UserList
        users={filteredUsers}
        onEdit={(user) => dispatch({ type: 'OPEN_EDIT', payload: user })}
        onDelete={(user) => dispatch({ type: 'OPEN_DELETE', payload: user })}
        onAddNewUser={() => dispatch({ type: 'OPEN_CREATE' })}
      />

      {/* Modal de Formulário (Cadastro e Edição) */}
      <Modal
        isOpen={state.isFormOpen}
        onClose={() => dispatch({ type: 'CLOSE_FORM' })}
        title={state.editingUser ? 'Editar Usuário' : 'Cadastrar Novo Usuário'}
        titleId="user-form-modal-title"
        maxWidth="600px"
      >
        <UserForm
          editingUser={state.editingUser}
          profiles={profiles}
          errors={state.formErrors}
          isSubmitting={state.isSubmitting}
          onSave={handleSaveUser}
          onCancel={() => dispatch({ type: 'CLOSE_FORM' })}
        />
      </Modal>

      {/* Modal de Confirmação de Exclusão */}
      <DeleteConfirmModal
        user={state.userToDelete}
        isOpen={Boolean(state.userToDelete)}
        onClose={() => dispatch({ type: 'CLOSE_DELETE' })}
        onConfirm={handleDeleteUser}
      />
    </div>
  );
};
