import { Profile, FunctionalityRef, CreateProfileDTO, ProfileFilters, ProfileFormErrors } from '../types/profile';

/**
 * Funcionalidades disponíveis no sistema.
 * Estrutura preparada para futura integração com o CRUD de Funcionalidades.
 */
export const AVAILABLE_FUNCTIONALITIES: FunctionalityRef[] = [
  {
    id: 'func-users-read',
    nome: 'Visualizar Usuários',
    modulo: 'Usuários',
    descricao: 'Permite consultar a listagem de usuários do sistema',
  },
  {
    id: 'func-users-write',
    nome: 'Gerenciar Usuários',
    modulo: 'Usuários',
    descricao: 'Permite cadastrar, editar e excluir usuários',
  },
  {
    id: 'func-profiles-read',
    nome: 'Visualizar Perfis',
    modulo: 'Perfis',
    descricao: 'Permite consultar a listagem de perfis de acesso',
  },
  {
    id: 'func-profiles-write',
    nome: 'Gerenciar Perfis',
    modulo: 'Perfis',
    descricao: 'Permite cadastrar, editar e excluir perfis e permissões',
  },
  {
    id: 'func-reports-read',
    nome: 'Visualizar Relatórios',
    modulo: 'Relatórios',
    descricao: 'Permite emitir e visualizar relatórios gerenciais',
  },
  {
    id: 'func-audit-read',
    nome: 'Consultar Auditoria',
    modulo: 'Auditoria',
    descricao: 'Permite visualizar logs de auditoria e segurança',
  },
];

/**
 * Perfis iniciais mantidos exclusivamente em memória durante a execução.
 * Nenhuma persistência em localStorage, cookies ou APIs externas.
 */
export const INITIAL_IN_MEMORY_PROFILES: Profile[] = [
  {
    id: 'prof-admin',
    nome: 'Administrador',
    descricao: 'Acesso total e irrestrito a todas as funcionalidades do sistema',
    funcionalidades: [
      'func-users-read',
      'func-users-write',
      'func-profiles-read',
      'func-profiles-write',
      'func-reports-read',
      'func-audit-read',
    ],
    status: 'ativo',
    criadoEm: '2026-11-15T09:00:00Z',
  },
  {
    id: 'prof-gestor',
    nome: 'Gestor',
    descricao: 'Gerenciamento operacional de usuários, visualização de perfis e relatórios',
    funcionalidades: [
      'func-users-read',
      'func-users-write',
      'func-profiles-read',
      'func-reports-read',
    ],
    status: 'ativo',
    criadoEm: '2026-11-16T11:30:00Z',
  },
  {
    id: 'prof-operador',
    nome: 'Operador',
    descricao: 'Acesso para operações diárias de atendimento e visualização de dados',
    funcionalidades: ['func-users-read', 'func-reports-read'],
    status: 'ativo',
    criadoEm: '2026-11-17T14:15:00Z',
  },
  {
    id: 'prof-leitor',
    nome: 'Leitor',
    descricao: 'Acesso restrito apenas à visualização de usuários e telas básicas',
    funcionalidades: ['func-users-read'],
    status: 'inativo',
    criadoEm: '2026-11-18T16:45:00Z',
  },
];

export function isDuplicateProfileName(
  nome: string,
  profiles: Profile[],
  currentProfileId?: string
): boolean {
  const normalized = nome.trim().toLowerCase();
  return profiles.some(
    (profile) => profile.nome.toLowerCase() === normalized && profile.id !== currentProfileId
  );
}

export function validateProfileData(
  dto: CreateProfileDTO,
  profiles: Profile[],
  editingProfileId?: string
): { isValid: boolean; errors: ProfileFormErrors } {
  const errors: ProfileFormErrors = {};

  if (!dto.nome || !dto.nome.trim()) {
    errors.nome = 'O nome do perfil é obrigatório.';
  } else if (dto.nome.trim().length < 3) {
    errors.nome = 'O nome do perfil deve conter no mínimo 3 caracteres.';
  } else if (isDuplicateProfileName(dto.nome, profiles, editingProfileId)) {
    errors.nome = 'Já existe um perfil cadastrado com este nome.';
  }

  if (!dto.descricao || !dto.descricao.trim()) {
    errors.descricao = 'A descrição do perfil é obrigatória.';
  } else if (dto.descricao.trim().length < 5) {
    errors.descricao = 'A descrição deve conter no mínimo 5 caracteres.';
  }

  if (!dto.funcionalidades || dto.funcionalidades.length === 0) {
    errors.funcionalidades = 'Selecione ao menos uma funcionalidade para associar ao perfil.';
  }

  if (!dto.status) {
    errors.status = 'Selecione o status do perfil.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProfiles(profiles: Profile[], filters: ProfileFilters): Profile[] {
  return profiles.filter((profile) => {
    // Filtro por status
    if (filters.status !== 'todos' && profile.status !== filters.status) {
      return false;
    }

    // Filtro por pesquisa (nome ou descrição)
    if (filters.search.trim()) {
      const query = filters.search.trim().toLowerCase();
      const matchNome = profile.nome.toLowerCase().includes(query);
      const matchDesc = profile.descricao.toLowerCase().includes(query);
      return matchNome || matchDesc;
    }

    return true;
  });
}
