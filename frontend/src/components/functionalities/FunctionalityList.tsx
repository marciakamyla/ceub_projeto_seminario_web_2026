import React from 'react';
import { Functionality } from '../../types/functionality';
import { StatusBadge } from '../ui/StatusBadge';
import { MaterializeButton } from '../MaterializeButton';

interface FunctionalityListProps {
  functionalities: Functionality[];
  onEdit: (functionality: Functionality) => void;
  onDelete: (functionality: Functionality) => void;
  onAddNewFunctionality: () => void;
}

export const FunctionalityList: React.FC<FunctionalityListProps> = ({
  functionalities,
  onEdit,
  onDelete,
  onAddNewFunctionality,
}) => {
  if (functionalities.length === 0) {
    return (
      <div
        className="card-theme"
        style={{
          padding: '3rem 1.5rem',
          textAlign: 'center',
          backgroundColor: '#ffffff',
        }}
        data-testid="empty-functionalities-state"
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#fbf5fc',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <i className="material-icons" style={{ fontSize: '32px', color: '#43054E' }}>
            extension
          </i>
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b', margin: '0 0 0.5rem 0' }}>
          Nenhuma funcionalidade encontrada
        </h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>
          Não foram localizados registros com os critérios de busca atuais ou a base em memória está vazia.
        </p>
        <MaterializeButton
          type="button"
          variant="primary"
          size="medium"
          onClick={onAddNewFunctionality}
          data-testid="empty-add-func-btn"
        >
          <i className="material-icons" style={{ marginRight: '6px' }}>add</i>
          Cadastrar Primeira Funcionalidade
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
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Nome da Funcionalidade</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Descrição</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Módulo</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700 }}>Status</th>
              <th style={{ padding: '1rem', color: '#1e293b', fontWeight: 700, textAlign: 'center' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {functionalities.map((func) => (
              <tr
                key={func.id}
                data-testid={`func-row-${func.id}`}
                style={{ borderBottom: '1px solid #f1f5f9' }}
              >
                <td style={{ padding: '1rem', fontWeight: 700, color: '#1e293b' }}>
                  {func.nome}
                </td>
                <td style={{ padding: '1rem', color: '#475569', maxWidth: '300px' }}>
                  {func.descricao}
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
                    {func.modulo}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <StatusBadge status={func.status} />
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
                      onClick={() => onEdit(func)}
                      data-testid={`edit-func-${func.id}`}
                      aria-label={`Editar funcionalidade ${func.nome}`}
                      title={`Editar ${func.nome}`}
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
                      onClick={() => onDelete(func)}
                      data-testid={`delete-func-${func.id}`}
                      aria-label={`Excluir funcionalidade ${func.nome}`}
                      title={`Excluir ${func.nome}`}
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
