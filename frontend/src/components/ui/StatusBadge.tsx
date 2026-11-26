import React from 'react';
import { UserStatus } from '../../types/user';

interface StatusBadgeProps {
  status: UserStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const isAtivo = status === 'ativo';

  return (
    <span
      className={`chip-status ${isAtivo ? 'chip-ativo' : 'chip-inativo'} ${className}`}
      role="status"
      aria-label={`Status do usuário: ${isAtivo ? 'Ativo' : 'Inativo'}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        backgroundColor: isAtivo ? '#ecfdf5' : '#f1f5f9',
        color: isAtivo ? '#047857' : '#475569',
        border: `1px solid ${isAtivo ? '#a7f3d0' : '#cbd5e1'}`,
      }}
    >
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: isAtivo ? '#047857' : '#64748b',
          marginRight: '6px',
        }}
        aria-hidden="true"
      />
      {isAtivo ? 'Ativo' : 'Inativo'}
    </span>
  );
};
