import React from 'react';
import { User } from '../../types/user';
import { StatusBadge } from '../ui/StatusBadge';
import { MaterializeButton } from '../MaterializeButton';

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onAddNewUser: () => void;
}

export const UserList: React.FC<UserListProps> = ({
  users,
  onEdit,
  onDelete,
  onAddNewUser,
}) => {
  if (users.length === 0) {
    return (
      <div
        className="card-theme"
        style={{
          padding: '3rem 1.5rem',
          textAlign: 'center',
          backgroundColor: '#ffffff',
        }}
        data-testid="empty-users-state"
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
            people_outline
          </i>
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b', margin: '0 0 0.5rem 0' }}>
          Nenhum usuário encontrado
        </h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>
          Não foram localizados registros com os critérios de busca atuais ou a base em memória está vazia.
        </p>
        <MaterializeButton
          type="button"
          variant="primary"
          size="medium"
          onClick={onAddNewUser}
          data-testid="empty-add-btn"
        >
          <i className="material-icons" style={{ marginRight: '6px' }}>add</i>
          Cadastrar Primeiro Usuário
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
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Nome Completo</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>E-mail</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Telefone</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Perfil</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Status</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700, textAlign: 'center' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} data-testid={`user-row-${user.id}`} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '1rem', fontWeight: 600, color: '#1e293b' }}>
                  {user.nome}
                </td>
                <td style={{ padding: '1rem', color: '#475569' }}>
                  {user.email}
                </td>
                <td style={{ padding: '1rem', color: '#475569' }}>
                  {user.telefone}
                </td>
                <td style={{ padding: '1rem' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      backgroundColor: '#f1f5f9',
                      color: '#334155',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    {user.perfilNome}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <StatusBadge status={user.status} />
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
                      onClick={() => onEdit(user)}
                      data-testid={`edit-user-${user.id}`}
                      aria-label={`Editar usuário ${user.nome}`}
                      title={`Editar ${user.nome}`}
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
                      onClick={() => onDelete(user)}
                      data-testid={`delete-user-${user.id}`}
                      aria-label={`Excluir usuário ${user.nome}`}
                      title={`Excluir ${user.nome}`}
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
