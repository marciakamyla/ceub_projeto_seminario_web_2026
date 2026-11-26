import React from 'react';
import { Profile } from '../../types/profile';
import { StatusBadge } from '../ui/StatusBadge';
import { MaterializeButton } from '../MaterializeButton';

interface ProfileListProps {
  profiles: Profile[];
  onEdit: (profile: Profile) => void;
  onDelete: (profile: Profile) => void;
  onAddNewProfile: () => void;
}

export const ProfileList: React.FC<ProfileListProps> = ({
  profiles,
  onEdit,
  onDelete,
  onAddNewProfile,
}) => {
  if (profiles.length === 0) {
    return (
      <div
        className="card-theme"
        style={{
          padding: '3rem 1.5rem',
          textAlign: 'center',
          backgroundColor: '#ffffff',
        }}
        data-testid="empty-profiles-state"
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#fdf2f9',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <i className="material-icons" style={{ fontSize: '32px', color: '#43054E' }}>
            badge
          </i>
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b', margin: '0 0 0.5rem 0' }}>
          Nenhum perfil encontrado
        </h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>
          Não foram localizados registros com os critérios de busca atuais ou a base em memória está vazia.
        </p>
        <MaterializeButton
          type="button"
          variant="primary"
          size="medium"
          onClick={onAddNewProfile}
          data-testid="empty-add-profile-btn"
        >
          <i className="material-icons" style={{ marginRight: '6px' }}>add</i>
          Cadastrar Primeiro Perfil
        </MaterializeButton>
      </div>
    );
  }

  return (
    <div className="card-theme" style={{ overflow: 'hidden' }}>
      <div className="table-responsive-wrapper" style={{ width: '100%', overflowX: 'auto' }}>
        <table className="responsive-table highlight custom-users-table" style={{ width: '100%', margin: 0 }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Nome do Perfil</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Descrição</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Funcionalidades</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Status</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700, textAlign: 'center' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((profile) => (
              <tr
                key={profile.id}
                data-testid={`profile-row-${profile.id}`}
                style={{ borderBottom: '1px solid #f1f5f9' }}
              >
                <td style={{ padding: '1rem', fontWeight: 700, color: '#1e293b' }}>
                  {profile.nome}
                </td>
                <td style={{ padding: '1rem', color: '#475569', maxWidth: '320px' }}>
                  {profile.descricao}
                </td>
                <td style={{ padding: '1rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    <i className="material-icons" style={{ fontSize: '15px', color: '#43054E' }}>
                      verified_user
                    </i>
                    {profile.funcionalidades.length}{' '}
                    {profile.funcionalidades.length === 1 ? 'permissão' : 'permissões'}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <StatusBadge status={profile.status} />
                </td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onEdit(profile)}
                      data-testid={`edit-profile-${profile.id}`}
                      aria-label={`Editar perfil ${profile.nome}`}
                      title={`Editar ${profile.nome}`}
                      className="btn-action-edit"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #cbd5e1',
                        borderRadius: '6px',
                        padding: '6px 10px',
                        color: '#0284c7',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <i className="material-icons" style={{ fontSize: '18px' }} aria-hidden="true">
                        edit
                      </i>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(profile)}
                      data-testid={`delete-profile-${profile.id}`}
                      aria-label={`Excluir perfil ${profile.nome}`}
                      title={`Excluir ${profile.nome}`}
                      className="btn-action-delete"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #fecdd3',
                        borderRadius: '6px',
                        padding: '6px 10px',
                        color: '#e11d48',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <i className="material-icons" style={{ fontSize: '18px' }} aria-hidden="true">
                        delete_forever
                      </i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
