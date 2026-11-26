export type ProfileStatus = 'ativo' | 'inativo';

export interface FunctionalityRef {
  id: string;
  nome: string;
  modulo: string;
  descricao: string;
}

export interface Profile {
  id: string;
  nome: string;
  descricao: string;
  funcionalidades: string[]; // IDs das funcionalidades associadas
  status: ProfileStatus;
  criadoEm: string;
}

export interface CreateProfileDTO {
  nome: string;
  descricao: string;
  funcionalidades: string[];
  status: ProfileStatus;
}

export interface UpdateProfileDTO extends CreateProfileDTO {
  id: string;
}

export interface ProfileFilters {
  search: string;
  status: 'todos' | ProfileStatus;
}

export interface ProfileFormErrors {
  nome?: string;
  descricao?: string;
  funcionalidades?: string;
  status?: string;
}
