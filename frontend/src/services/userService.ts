import { User, UserProfileRef, UserFilters, CreateUserDTO, UserFormErrors } from '../types/user';
import { isValidEmail, isValidPhone, isDuplicateEmail } from '../utils/validators';

/**
 * Perfis disponíveis no sistema (preparado para futura integração com CRUD de Perfis).
 */
export const AVAILABLE_PROFILES: UserProfileRef[] = [
  { id: 'prof-admin', nome: 'Administrador', descricao: 'Acesso total ao sistema' },
  { id: 'prof-gestor', nome: 'Gestor', descricao: 'Gerenciamento de módulos e relatórios' },
  { id: 'prof-operador', nome: 'Operador', descricao: 'Operações diárias e atendimentos' },
  { id: 'prof-leitor', nome: 'Leitor', descricao: 'Apenas visualização de dados' },
];

/**
 * Registros iniciais mantidos estritamente em memória durante a execução.
 * Nenhuma persistência em localStorage, cookies ou APIs externas.
 */
export const INITIAL_IN_MEMORY_USERS: User[] = [
  {
    id: 'usr-1',
    nome: 'Carlos Eduardo Santos',
    email: 'carlos.santos@ceub.edu.br',
    telefone: '(61) 98765-4321',
    perfilId: 'prof-admin',
    perfilNome: 'Administrador',
    status: 'ativo',
    criadoEm: '2026-11-15T10:00:00Z',
  },
  {
    id: 'usr-2',
    nome: 'Fernanda Lima Rocha',
    email: 'fernanda.rocha@ceub.edu.br',
    telefone: '(61) 99123-4567',
    perfilId: 'prof-gestor',
    perfilNome: 'Gestor',
    status: 'ativo',
    criadoEm: '2026-11-16T14:30:00Z',
  },
  {
    id: 'usr-3',
    nome: 'Rodrigo Albuquerque',
    email: 'rodrigo.albuquerque@ceub.edu.br',
    telefone: '(61) 98456-7890',
    perfilId: 'prof-operador',
    perfilNome: 'Operador',
    status: 'inativo',
    criadoEm: '2026-11-17T09:15:00Z',
  },
];

export function validateUserData(
  dto: CreateUserDTO,
  users: User[],
  editingUserId?: string
): { isValid: boolean; errors: UserFormErrors } {
  const errors: UserFormErrors = {};

  if (!dto.nome || !dto.nome.trim()) {
    errors.nome = 'O nome completo é obrigatório.';
  } else if (dto.nome.trim().length < 3) {
    errors.nome = 'O nome deve conter no mínimo 3 caracteres.';
  }

  if (!dto.email || !dto.email.trim()) {
    errors.email = 'O e-mail é obrigatório.';
  } else if (!isValidEmail(dto.email)) {
    errors.email = 'Informe um endereço de e-mail válido (ex: usuario@dominio.com).';
  } else if (isDuplicateEmail(dto.email, users, editingUserId)) {
    errors.email = 'Este e-mail já está cadastrado para outro usuário.';
  }

  if (!dto.telefone || !dto.telefone.trim()) {
    errors.telefone = 'O telefone é obrigatório.';
  } else if (!isValidPhone(dto.telefone)) {
    errors.telefone = 'Informe um telefone válido com DDD (mínimo 10 dígitos).';
  }

  if (!dto.perfilId) {
    errors.perfilId = 'Selecione um perfil de acesso.';
  }

  if (!dto.status) {
    errors.status = 'Selecione o status do usuário.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterUsers(users: User[], filters: UserFilters): User[] {
  return users.filter((user) => {
    // Filtro por status
    if (filters.status !== 'todos' && user.status !== filters.status) {
      return false;
    }

    // Filtro por pesquisa (nome ou email)
    if (filters.search.trim()) {
      const query = filters.search.trim().toLowerCase();
      const matchNome = user.nome.toLowerCase().includes(query);
      const matchEmail = user.email.toLowerCase().includes(query);
      const matchPerfil = user.perfilNome.toLowerCase().includes(query);
      return matchNome || matchEmail || matchPerfil;
    }

    return true;
  });
}
