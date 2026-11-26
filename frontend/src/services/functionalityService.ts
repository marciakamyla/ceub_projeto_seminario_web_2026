import {
  Functionality,
  CreateFunctionalityDTO,
  FunctionalityFilters,
  FunctionalityFormErrors,
} from '../types/functionality';

/**
 * Módulos predefinidos do sistema para classificação das funcionalidades.
 */
export const AVAILABLE_MODULES: string[] = [
  'Usuários',
  'Perfis',
  'Relatórios',
  'Auditoria',
  'Configurações',
];

/**
 * Funcionalidades iniciais mantidas estritamente em memória durante a sessão.
 */
export const INITIAL_IN_MEMORY_FUNCTIONALITIES: Functionality[] = [
  {
    id: 'func-users-read',
    nome: 'Visualizar Usuários',
    descricao: 'Permite consultar e pesquisar na listagem de usuários do sistema',
    modulo: 'Usuários',
    status: 'ativo',
    criadoEm: '2026-11-15T08:00:00Z',
  },
  {
    id: 'func-users-write',
    nome: 'Gerenciar Usuários',
    descricao: 'Permite cadastrar, editar e excluir registros de usuários',
    modulo: 'Usuários',
    status: 'ativo',
    criadoEm: '2026-11-15T08:30:00Z',
  },
  {
    id: 'func-profiles-read',
    nome: 'Visualizar Perfis',
    descricao: 'Permite consultar e pesquisar perfis de acesso cadastrados',
    modulo: 'Perfis',
    status: 'ativo',
    criadoEm: '2026-11-15T09:00:00Z',
  },
  {
    id: 'func-profiles-write',
    nome: 'Gerenciar Perfis',
    descricao: 'Permite cadastrar, editar e excluir perfis e permissões associadas',
    modulo: 'Perfis',
    status: 'ativo',
    criadoEm: '2026-11-15T09:30:00Z',
  },
  {
    id: 'func-reports-read',
    nome: 'Visualizar Relatórios',
    descricao: 'Permite emitir e visualizar relatórios gerenciais e estatísticas',
    modulo: 'Relatórios',
    status: 'ativo',
    criadoEm: '2026-11-15T10:00:00Z',
  },
  {
    id: 'func-audit-read',
    nome: 'Consultar Auditoria',
    descricao: 'Permite consultar logs de auditoria, acessos e operações sensíveis',
    modulo: 'Auditoria',
    status: 'ativo',
    criadoEm: '2026-11-15T10:30:00Z',
  },
];

export function isDuplicateFunctionalityName(
  nome: string,
  functionalities: Functionality[],
  currentFunctionalityId?: string
): boolean {
  const normalized = nome.trim().toLowerCase();
  return functionalities.some(
    (func) => func.nome.toLowerCase() === normalized && func.id !== currentFunctionalityId
  );
}

export function validateFunctionalityData(
  dto: CreateFunctionalityDTO,
  functionalities: Functionality[],
  editingId?: string
): { isValid: boolean; errors: FunctionalityFormErrors } {
  const errors: FunctionalityFormErrors = {};

  if (!dto.nome || !dto.nome.trim()) {
    errors.nome = 'O nome da funcionalidade é obrigatório.';
  } else if (dto.nome.trim().length < 3) {
    errors.nome = 'O nome deve conter no mínimo 3 caracteres.';
  } else if (isDuplicateFunctionalityName(dto.nome, functionalities, editingId)) {
    errors.nome = 'Já existe uma funcionalidade cadastrada com este nome.';
  }

  if (!dto.descricao || !dto.descricao.trim()) {
    errors.descricao = 'A descrição da funcionalidade é obrigatória.';
  } else if (dto.descricao.trim().length < 5) {
    errors.descricao = 'A descrição deve conter no mínimo 5 caracteres.';
  }

  if (!dto.modulo || !dto.modulo.trim()) {
    errors.modulo = 'Selecione ou informe o módulo ao qual a funcionalidade pertence.';
  }

  if (!dto.status) {
    errors.status = 'Selecione o status da funcionalidade.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterFunctionalities(
  functionalities: Functionality[],
  filters: FunctionalityFilters
): Functionality[] {
  return functionalities.filter((func) => {
    // Filtro por status
    if (filters.status !== 'todos' && func.status !== filters.status) {
      return false;
    }

    // Filtro por módulo
    if (filters.modulo !== 'todos' && func.modulo !== filters.modulo) {
      return false;
    }

    // Filtro por pesquisa textual (nome, descrição ou módulo)
    if (filters.search.trim()) {
      const query = filters.search.trim().toLowerCase();
      const matchNome = func.nome.toLowerCase().includes(query);
      const matchDesc = func.descricao.toLowerCase().includes(query);
      const matchMod = func.modulo.toLowerCase().includes(query);
      return matchNome || matchDesc || matchMod;
    }

    return true;
  });
}
