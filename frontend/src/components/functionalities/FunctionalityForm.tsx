import React, { useState, useEffect } from 'react';
import {
  Functionality,
  CreateFunctionalityDTO,
  UpdateFunctionalityDTO,
  FunctionalityFormErrors,
  FunctionalityStatus,
} from '../../types/functionality';
import { MaterializeInput } from '../MaterializeInput';
import { MaterializeSelect } from '../ui/MaterializeSelect';
import { MaterializeButton } from '../MaterializeButton';

interface FunctionalityFormProps {
  editingFunctionality: Functionality | null;
  availableModules: string[];
  errors: FunctionalityFormErrors;
  isSubmitting: boolean;
  onSave: (data: CreateFunctionalityDTO | UpdateFunctionalityDTO) => boolean;
  onCancel: () => void;
}

export const FunctionalityForm: React.FC<FunctionalityFormProps> = ({
  editingFunctionality,
  availableModules,
  errors,
  isSubmitting,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateFunctionalityDTO>({
    nome: '',
    descricao: '',
    modulo: '',
    status: 'ativo',
  });

  useEffect(() => {
    if (editingFunctionality) {
      setFormData({
        nome: editingFunctionality.nome,
        descricao: editingFunctionality.descricao,
        modulo: editingFunctionality.modulo,
        status: editingFunctionality.status,
      });
    } else {
      setFormData({
        nome: '',
        descricao: '',
        modulo: '',
        status: 'ativo',
      });
    }
  }, [editingFunctionality]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFunctionality) {
      onSave({
        ...formData,
        id: editingFunctionality.id,
      });
    } else {
      onSave(formData);
    }
  };

  const moduleOptions = availableModules.map((m) => ({
    value: m,
    label: `Módulo: ${m}`,
  }));

  const statusOptions = [
    { value: 'ativo', label: 'Ativo' },
    { value: 'inativo', label: 'Inativo' },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate data-testid="functionality-form">
      <div className="row" style={{ margin: 0 }}>
        <MaterializeInput
          id="func-nome"
          label="Nome da Funcionalidade"
          required
          value={formData.nome}
          error={errors.nome}
          helperText="Ex: Exportar Relatórios Financeiros, Cancelar Matrícula"
          onChange={(e) => setFormData((prev) => ({ ...prev, nome: e.target.value }))}
          autoFocus
        />

        <MaterializeInput
          id="func-descricao"
          label="Descrição"
          required
          value={formData.descricao}
          error={errors.descricao}
          helperText="Descreva a finalidade desta permissão de acesso"
          onChange={(e) => setFormData((prev) => ({ ...prev, descricao: e.target.value }))}
        />

        <MaterializeSelect
          id="func-modulo"
          label="Módulo do Sistema"
          required
          placeholder="Selecione o módulo de pertinência"
          options={moduleOptions}
          value={formData.modulo}
          error={errors.modulo}
          helperText="Define a qual subsistema esta permissão pertence"
          onChange={(e) => setFormData((prev) => ({ ...prev, modulo: e.target.value }))}
        />

        <MaterializeSelect
          id="func-status"
          label="Status"
          required
          placeholder="Selecione o status"
          options={statusOptions}
          value={formData.status}
          error={errors.status}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, status: e.target.value as FunctionalityStatus }))
          }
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
          data-testid="cancel-func-btn"
        >
          Cancelar
        </MaterializeButton>

        <MaterializeButton
          type="submit"
          variant="primary"
          size="medium"
          isLoading={isSubmitting}
          data-testid="save-func-btn"
        >
          {editingFunctionality ? 'Salvar Alterações' : 'Cadastrar Funcionalidade'}
        </MaterializeButton>
      </div>
    </form>
  );
};
