export type UserStatus = 'ativo' | 'inativo';

export interface UserProfileRef {
  id: string;
  nome: string;
  descricao?: string;
}

export interface User {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  perfilId: string;
  perfilNome: string;
  status: UserStatus;
  criadoEm: string;
}

export interface CreateUserDTO {
  nome: string;
  email: string;
  telefone: string;
  perfilId: string;
  status: UserStatus;
}

export interface UpdateUserDTO extends CreateUserDTO {
  id: string;
}

export interface UserFilters {
  search: string;
  status: 'todos' | UserStatus;
}

export interface UserFormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  perfilId?: string;
  status?: string;
}
