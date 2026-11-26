import React, { useState, useEffect } from 'react';
import {
  Profile,
  CreateProfileDTO,
  UpdateProfileDTO,
  ProfileFormErrors,
  FunctionalityRef,
  ProfileStatus,
} from '../../types/profile';
import { MaterializeInput } from '../MaterializeInput';
import { MaterializeSelect } from '../ui/MaterializeSelect';
import { MaterializeButton } from '../MaterializeButton';

interface ProfileFormProps {
  editingProfile: Profile | null;
  functionalities: FunctionalityRef[];
  errors: ProfileFormErrors;
  isSubmitting: boolean;
  onSave: (data: CreateProfileDTO | UpdateProfileDTO) => boolean;
  onCancel: () => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  editingProfile,
  functionalities,
  errors,
  isSubmitting,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateProfileDTO>({
    nome: '',
    descricao: '',
    funcionalidades: [],
    status: 'ativo',
  });

  useEffect(() => {
    if (editingProfile) {
      setFormData({
        nome: editingProfile.nome,
        descricao: editingProfile.descricao,
        funcionalidades: editingProfile.funcionalidades,
        status: editingProfile.status,
      });
    } else {
      setFormData({
        nome: '',
        descricao: '',
        funcionalidades: [],
        status: 'ativo',
      });
    }
  }, [editingProfile]);

  const handleToggleFunctionality = (funcId: string) => {
    setFormData((prev) => {
      const exists = prev.funcionalidades.includes(funcId);
      const updated = exists
        ? prev.funcionalidades.filter((id) => id !== funcId)
        : [...prev.funcionalidades, funcId];
      return { ...prev, funcionalidades: updated };
    });
  };

  const handleSelectAll = () => {
    setFormData((prev) => ({
      ...prev,
      funcionalidades: functionalities.map((f) => f.id),
    }));
  };

  const handleClearAll = () => {
    setFormData((prev) => ({
      ...prev,
      funcionalidades: [],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProfile) {
      onSave({
        ...formData,
        id: editingProfile.id,
      });
    } else {
      onSave(formData);
    }
  };

  const statusOptions = [
    { value: 'ativo', label: 'Ativo' },
    { value: 'inativo', label: 'Inativo' },
  ];

  // Agrupar funcionalidades por módulo
  const modulesMap = functionalities.reduce<Record<string, FunctionalityRef[]>>((acc, func) => {
    if (!acc[func.modulo]) {
      acc[func.modulo] = [];
    }
    acc[func.modulo].push(func);
    return acc;
  }, {});

  return (
    <form onSubmit={handleSubmit} noValidate data-testid="profile-form">
      <div className="row" style={{ margin: 0 }}>
        <MaterializeInput
          id="profile-nome"
          label="Nome do Perfil"
          required
          value={formData.nome}
          error={errors.nome}
          helperText="Ex: Administrador, Gestor, Auditor"
          onChange={(e) => setFormData((prev) => ({ ...prev, nome: e.target.value }))}
          autoFocus
        />

        <MaterializeInput
          id="profile-descricao"
          label="Descrição do Perfil"
          required
          value={formData.descricao}
          error={errors.descricao}
          helperText="Descreva o propósito e escopo deste perfil de acesso"
          onChange={(e) => setFormData((prev) => ({ ...prev, descricao: e.target.value }))}
        />

        <MaterializeSelect
          id="profile-status"
          label="Status do Perfil"
          required
          placeholder="Selecione o status"
          options={statusOptions}
          value={formData.status}
          error={errors.status}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, status: e.target.value as ProfileStatus }))
          }
        />

        {/* Grupo de Funcionalidades Associadas */}
        <div className="col s12" style={{ marginTop: '1rem', marginBottom: '1rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.5rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <label
              style={{
                fontSize: '0.95rem',
                color: '#1e293b',
                fontWeight: 700,
                display: 'block',
              }}
            >
              Funcionalidades e Permissões Associadas{' '}
              <span aria-hidden="true" style={{ color: '#43054E', fontWeight: 'bold' }}>
                *
              </span>
            </label>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={handleSelectAll}
                className="btn-flat"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#43054E',
                  padding: '0 6px',
                  height: '28px',
                  lineHeight: '28px',
                  cursor: 'pointer',
                }}
              >
                Marcar Todas
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="btn-flat"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#64748b',
                  padding: '0 6px',
                  height: '28px',
                  lineHeight: '28px',
                  cursor: 'pointer',
                }}
              >
                Desmarcar Todas
              </button>
            </div>
          </div>

          <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.825rem', color: '#64748b' }}>
            Selecione as permissões que os usuários vinculados a este perfil poderão executar.
          </p>

          {errors.funcionalidades && (
            <span
              id="profile-funcionalidades-error"
              role="alert"
              className="helper-text error-message"
              style={{
                color: '#c2185b',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '0.75rem',
                display: 'block',
              }}
            >
              {errors.funcionalidades}
            </span>
          )}

          <div
            role="group"
            aria-label="Lista de funcionalidades por módulo"
            style={{
              border: `1px solid ${errors.funcionalidades ? '#fecdd3' : '#e2e8f0'}`,
              borderRadius: '8px',
              padding: '1rem',
              backgroundColor: '#f8fafc',
              maxHeight: '260px',
              overflowY: 'auto',
            }}
          >
            {Object.entries(modulesMap).map(([modulo, funcs]) => (
              <div key={modulo} style={{ marginBottom: '1rem' }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#334155',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    marginBottom: '0.5rem',
                    borderBottom: '1px solid #e2e8f0',
                    paddingBottom: '0.25rem',
                  }}
                >
                  Módulo: {modulo}
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {funcs.map((func) => {
                    const isChecked = formData.funcionalidades.includes(func.id);
                    const checkboxId = `chk-func-${func.id}`;

                    return (
                      <label
                        key={func.id}
                        htmlFor={checkboxId}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          cursor: 'pointer',
                          padding: '0.35rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: isChecked ? '#fbf5fc' : 'transparent',
                          transition: 'background-color 0.15s ease',
                        }}
                      >
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleFunctionality(func.id)}
                          data-testid={`checkbox-func-${func.id}`}
                          style={{
                            marginTop: '3px',
                            cursor: 'pointer',
                            accentColor: '#43054E',
                            width: '16px',
                            height: '16px',
                          }}
                        />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              color: isChecked ? '#43054E' : '#1e293b',
                            }}
                          >
                            {func.nome}
                          </span>
                          <span style={{ fontSize: '0.785rem', color: '#64748b' }}>
                            {func.descricao}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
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
          data-testid="cancel-profile-btn"
        >
          Cancelar
        </MaterializeButton>

        <MaterializeButton
          type="submit"
          variant="primary"
          size="medium"
          isLoading={isSubmitting}
          data-testid="save-profile-btn"
        >
          {editingProfile ? 'Salvar Alterações' : 'Cadastrar Perfil'}
        </MaterializeButton>
      </div>
    </form>
  );
};
