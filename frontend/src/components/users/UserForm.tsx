import React, { useState, useEffect } from 'react';
import { User, CreateUserDTO, UpdateUserDTO, UserFormErrors, UserProfileRef, UserStatus } from '../../types/user';
import { MaterializeInput } from '../MaterializeInput';
import { MaterializeSelect } from '../ui/MaterializeSelect';
import { MaterializeButton } from '../MaterializeButton';
import { formatPhone } from '../../utils/validators';

interface UserFormProps {
  editingUser: User | null;
  profiles: UserProfileRef[];
  errors: UserFormErrors;
  isSubmitting: boolean;
  onSave: (data: CreateUserDTO | UpdateUserDTO) => boolean;
  onCancel: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({
  editingUser,
  profiles,
  errors,
  isSubmitting,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateUserDTO>({
    nome: '',
    email: '',
    telefone: '',
    perfilId: '',
    status: 'ativo',
  });

  useEffect(() => {
    if (editingUser) {
      setFormData({
        nome: editingUser.nome,
        email: editingUser.email,
        telefone: editingUser.telefone,
        perfilId: editingUser.perfilId,
        status: editingUser.status,
      });
    } else {
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        perfilId: '',
        status: 'ativo',
      });
    }
  }, [editingUser]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData((prev) => ({ ...prev, telefone: formatted }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      onSave({
        ...formData,
        id: editingUser.id,
      });
    } else {
      onSave(formData);
    }
  };

  const profileOptions = profiles.map((p) => ({
    value: p.id,
    label: `${p.nome} - ${p.descricao || ''}`,
  }));

  const statusOptions = [
    { value: 'ativo', label: 'Ativo' },
    { value: 'inativo', label: 'Inativo' },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate data-testid="user-form">
      <div className="row" style={{ margin: 0 }}>
        <MaterializeInput
          id="user-nome"
          label="Nome Completo"
          required
          value={formData.nome}
          error={errors.nome}
          helperText="Digite o nome completo do usuário"
          onChange={(e) => setFormData((prev) => ({ ...prev, nome: e.target.value }))}
          autoFocus
        />

        <MaterializeInput
          id="user-email"
          type="email"
          label="E-mail"
          required
          value={formData.email}
          error={errors.email}
          helperText="Ex: usuario@dominio.com (único no sistema)"
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
        />

        <MaterializeInput
          id="user-telefone"
          type="tel"
          label="Telefone com DDD"
          required
          value={formData.telefone}
          error={errors.telefone}
          helperText="Ex: (61) 98765-4321"
          onChange={handlePhoneChange}
        />

        <MaterializeSelect
          id="user-perfil"
          label="Perfil Associado"
          required
          placeholder="Selecione um perfil de acesso"
          options={profileOptions}
          value={formData.perfilId}
          error={errors.perfilId}
          helperText="Define as permissões do usuário no sistema"
          onChange={(e) => setFormData((prev) => ({ ...prev, perfilId: e.target.value }))}
        />

        <MaterializeSelect
          id="user-status"
          label="Status"
          required
          placeholder="Selecione o status"
          options={statusOptions}
          value={formData.status}
          error={errors.status}
          onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as UserStatus }))}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
          gap: '0.75rem',
          marginTop: '1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <MaterializeButton
          type="button"
          variant="secondary"
          size="medium"
          onClick={onCancel}
          disabled={isSubmitting}
          data-testid="cancel-btn"
        >
          Cancelar
        </MaterializeButton>

        <MaterializeButton
          type="submit"
          variant="primary"
          size="medium"
          isLoading={isSubmitting}
          data-testid="save-user-btn"
        >
          {editingUser ? 'Salvar Alterações' : 'Cadastrar Usuário'}
        </MaterializeButton>
      </div>
    </form>
  );
};
