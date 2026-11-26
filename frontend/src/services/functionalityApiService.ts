/**
 * functionalityApiService.ts
 *
 * Serviço de integração com a API REST para o recurso Funcionalidades.
 * Este serviço é SEPARADO do functionalityService.ts (memória) e NÃO modifica o AppContext.
 *
 * Endpoints:
 *   GET    /api/functionalities        → fetchFunctionalitiesFromApi
 *   POST   /api/functionalities        → createFunctionalityApi
 *   PATCH  /api/functionalities/:id    → updateFunctionalityApi
 *   DELETE /api/functionalities/:id    → deleteFunctionalityApi
 */

import { api } from './api';
import { Functionality, FunctionalityStatus } from '../types/functionality';

// ---------------------------------------------------------------------------
// Tipos de entrada e saída
// ---------------------------------------------------------------------------

export interface PaginatedFunctionalities {
  data: Functionality[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface FetchFunctionalitiesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  modulo?: string;
}

export interface CreateFunctionalityPayload {
  nome: string;
  descricao: string;
  modulo: string;
  status: string;
}

export interface UpdateFunctionalityPayload {
  nome?: string;
  descricao?: string;
  modulo?: string;
  status?: string;
}

// ---------------------------------------------------------------------------
// Mapeamento da resposta do backend para o tipo Functionality do frontend
//
// O backend retorna:
//   { id, nome, descricao, modulo, status, createdAt, updatedAt, perfis?: [...] }
//
// O frontend espera `criadoEm`.
// ---------------------------------------------------------------------------
function mapApiFunctionalityToFunctionality(raw: any): Functionality {
  return {
    id: raw.id,
    nome: raw.nome,
    descricao: raw.descricao ?? '',
    modulo: raw.modulo ?? '',
    status: (raw.status as FunctionalityStatus) ?? 'ativo',
    criadoEm: raw.createdAt ?? raw.criadoEm ?? '',
  };
}

// ---------------------------------------------------------------------------
// Funções públicas
// ---------------------------------------------------------------------------

/**
 * Lista funcionalidades com paginação e filtros.
 * GET /api/functionalities?page=&limit=&search=&status=&modulo=
 */
export async function fetchFunctionalitiesFromApi(
  params: FetchFunctionalitiesParams = {},
): Promise<PaginatedFunctionalities> {
  const qs = new URLSearchParams();
  if (params.page !== undefined) qs.set('page', String(params.page));
  if (params.limit !== undefined) qs.set('limit', String(params.limit));
  if (params.search) qs.set('search', params.search);
  if (params.status) qs.set('status', params.status);
  if (params.modulo) qs.set('modulo', params.modulo);

  const endpoint = `/functionalities${qs.toString() ? `?${qs.toString()}` : ''}`;
  const response = await api.get<any>(endpoint);

  return {
    data: (response.data ?? []).map(mapApiFunctionalityToFunctionality),
    page: response.page ?? 1,
    limit: response.limit ?? 10,
    total: response.total ?? 0,
    totalPages: response.totalPages ?? 1,
  };
}

/**
 * Cria uma nova funcionalidade.
 * POST /api/functionalities
 */
export async function createFunctionalityApi(dto: CreateFunctionalityPayload): Promise<Functionality> {
  const raw = await api.post<any>('/functionalities', dto);
  return mapApiFunctionalityToFunctionality(raw);
}

/**
 * Atualiza parcialmente uma funcionalidade existente.
 * PATCH /api/functionalities/:id
 */
export async function updateFunctionalityApi(
  id: string,
  dto: UpdateFunctionalityPayload,
): Promise<Functionality> {
  const raw = await api.patch<any>(`/functionalities/${id}`, dto);
  return mapApiFunctionalityToFunctionality(raw);
}

/**
 * Remove uma funcionalidade pelo ID.
 * DELETE /api/functionalities/:id
 */
export async function deleteFunctionalityApi(id: string): Promise<void> {
  await api.delete<any>(`/functionalities/${id}`);
}
