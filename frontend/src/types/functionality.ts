export type FunctionalityStatus = 'ativo' | 'inativo';

export interface Functionality {
  id: string;
  nome: string;
  descricao: string;
  modulo: string;
  status: FunctionalityStatus;
  criadoEm: string;
}

export interface CreateFunctionalityDTO {
  nome: string;
  descricao: string;
  modulo: string;
  status: FunctionalityStatus;
}

export interface UpdateFunctionalityDTO extends CreateFunctionalityDTO {
  id: string;
}

export interface FunctionalityFilters {
  search: string;
  modulo: string; // 'todos' ou nome específico do módulo
  status: 'todos' | FunctionalityStatus;
}

export interface FunctionalityFormErrors {
  nome?: string;
  descricao?: string;
  modulo?: string;
  status?: string;
}
