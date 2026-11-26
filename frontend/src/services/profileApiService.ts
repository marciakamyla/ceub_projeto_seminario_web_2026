/**
 * profileApiService.ts
 *
 * Serviço de integração com a API REST para o recurso Perfis.
 * Este serviço é SEPARADO do profileService.ts (memória) e NÃO modifica o AppContext.
 *
 * Endpoints:
 *   GET    /api/profiles        → fetchProfilesFromApi
 *   POST   /api/profiles        → createProfileApi
 *   PATCH  /api/profiles/:id    → updateProfileApi
 *   DELETE /api/profiles/:id    → deleteProfileApi
 */

import { api } from './api';
import { Profile, ProfileStatus } from '../types/profile';

// ---------------------------------------------------------------------------
// Tipos de entrada e saída
// ---------------------------------------------------------------------------

export interface PaginatedProfiles {
  data: Profile[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface FetchProfilesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface CreateProfilePayload {
  nome: string;
  descricao: string;
  /** IDs das funcionalidades associadas */
  funcionalidadesIds: string[];
  status: string;
}

export interface UpdateProfilePayload {
  nome?: string;
  descricao?: string;
  /** IDs das funcionalidades associadas */
  funcionalidadesIds?: string[];
  status?: string;
}

// ---------------------------------------------------------------------------
// Mapeamento da resposta do backend para o tipo Profile do frontend
//
// O backend retorna:
//   { id, nome, descricao, status, createdAt, updatedAt, usuariosCount,
//     funcionalidades: [...], permissoesIds: string[] }
//
// O frontend espera `funcionalidades: string[]` (apenas IDs) e `criadoEm`.
// ---------------------------------------------------------------------------
function mapApiProfileToProfile(raw: any): Profile {
  // permissoesIds é o array de IDs de funcionalidades retornado pelo backend
  const funcionalidades: string[] =
    raw.permissoesIds ??
    (Array.isArray(raw.funcionalidades)
      ? raw.funcionalidades.map((f: any) => (typeof f === 'string' ? f : f.id))
      : []);

  return {
    id: raw.id,
    nome: raw.nome,
    descricao: raw.descricao ?? '',
    funcionalidades,
    status: (raw.status as ProfileStatus) ?? 'ativo',
    criadoEm: raw.createdAt ?? raw.criadoEm ?? '',
  };
}

// ---------------------------------------------------------------------------
// Funções públicas
// ---------------------------------------------------------------------------

/**
 * Lista perfis com paginação e filtros.
 * GET /api/profiles?page=&limit=&search=&status=
 */
export async function fetchProfilesFromApi(params: FetchProfilesParams = {}): Promise<PaginatedProfiles> {
  const qs = new URLSearchParams();
  if (params.page !== undefined) qs.set('page', String(params.page));
  if (params.limit !== undefined) qs.set('limit', String(params.limit));
  if (params.search) qs.set('search', params.search);
  if (params.status) qs.set('status', params.status);

  const endpoint = `/profiles${qs.toString() ? `?${qs.toString()}` : ''}`;
  const response = await api.get<any>(endpoint);

  return {
    data: (response.data ?? []).map(mapApiProfileToProfile),
    page: response.page ?? 1,
    limit: response.limit ?? 10,
    total: response.total ?? 0,
    totalPages: response.totalPages ?? 1,
  };
}

/**
 * Cria um novo perfil.
 * POST /api/profiles
 */
export async function createProfileApi(dto: CreateProfilePayload): Promise<Profile> {
  const raw = await api.post<any>('/profiles', dto);
  return mapApiProfileToProfile(raw);
}

/**
 * Atualiza parcialmente um perfil existente.
 * PATCH /api/profiles/:id
 */
export async function updateProfileApi(id: string, dto: UpdateProfilePayload): Promise<Profile> {
  const raw = await api.patch<any>(`/profiles/${id}`, dto);
  return mapApiProfileToProfile(raw);
}

/**
 * Remove um perfil pelo ID.
 * DELETE /api/profiles/:id
 */
export async function deleteProfileApi(id: string): Promise<void> {
  await api.delete<any>(`/profiles/${id}`);
}
