import React from 'react';
import { Profile } from '../../types/profile';
import { Modal } from '../ui/Modal';
import { MaterializeButton } from '../MaterializeButton';

interface DeleteProfileModalProps {
  profile: Profile | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (profileId: string) => void;
}

export const DeleteProfileModal: React.FC<DeleteProfileModalProps> = ({
  profile,
  isOpen,
  onClose,
  onConfirm,
}) => {
  if (!profile) return null;

  const handleConfirm = () => {
    onConfirm(profile.id);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar Exclusão de Perfil"
      titleId="delete-profile-modal-title"
      maxWidth="480px"
    >
      <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: '#fee2e2',
            color: '#dc2626',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <i className="material-icons" style={{ fontSize: '30px' }} aria-hidden="true">
            warning
          </i>
        </div>

        <p style={{ fontSize: '1rem', color: '#1e293b', margin: '0 0 0.5rem 0', fontWeight: 600 }}>
          Deseja realmente excluir o perfil de acesso abaixo?
        </p>

        <div
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            padding: '1rem',
            margin: '1rem 0',
            textAlign: 'left',
          }}
        >
          <div style={{ fontWeight: 700, color: '#1e293b', fontSize: '1rem' }}>{profile.nome}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '2px' }}>
            {profile.descricao}
          </div>
          <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
            Status: <strong>{profile.status === 'ativo' ? 'Ativo' : 'Inativo'}</strong> |{' '}
            Permissões: <strong>{profile.funcionalidades.length}</strong>
          </div>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '0 0 1.5rem 0' }}>
          Esta exclusão removerá o registro da memória da aplicação imediatamente.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <MaterializeButton
            type="button"
            variant="secondary"
            size="medium"
            onClick={onClose}
            data-testid="cancel-delete-profile-btn"
          >
            Cancelar
          </MaterializeButton>

          <button
            type="button"
            onClick={handleConfirm}
            data-testid="confirm-delete-profile-btn"
            className="btn waves-effect"
            style={{
              backgroundColor: '#e11d48',
              color: '#ffffff',
              borderRadius: '6px',
              fontWeight: 600,
              minHeight: '44px',
              border: 'none',
              cursor: 'pointer',
              padding: '0 1.5rem',
            }}
          >
            Confirmar Exclusão
          </button>
        </div>
      </div>
    </Modal>
  );
};
