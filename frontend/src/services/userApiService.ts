/**
 * userApiService.ts
 *
 * Serviço de integração com a API REST para o recurso Usuários.
 * Este serviço é SEPARADO do userService.ts (memória) e NÃO modifica o AppContext.
 *
 * Endpoints:
 *   GET    /api/users          → fetchUsersFromApi
 *   POST   /api/users          → createUserApi
 *   PATCH  /api/users/:id      → updateUserApi
 *   DELETE /api/users/:id      → deleteUserApi
 */

import { api } from './api';
import { User, UserStatus } from '../types/user';

// ---------------------------------------------------------------------------
// Tipos de entrada e saída
// ---------------------------------------------------------------------------

export interface PaginatedUsers {
  data: User[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface FetchUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  perfilId?: string;
}

export interface CreateUserPayload {
  nome: string;
  email: string;
  telefone: string;
  perfilId: string;
  status: string;
  senha?: string;
}

export interface UpdateUserPayload {
  nome?: string;
  email?: string;
  telefone?: string;
  perfilId?: string;
  status?: string;
}

// ---------------------------------------------------------------------------
// Mapeamento da resposta do backend para o tipo User do frontend
//
// O backend retorna o campo `perfil` como objeto incluído (join), ex:
//   { id, nome, email, telefone, perfilId, status, createdAt, perfil: { id, nome, ... } }
//
// O frontend espera `perfilNome` e `criadoEm` (camelCase pt-BR).
// ---------------------------------------------------------------------------
function mapApiUserToUser(raw: any): User {
  return {
    id: raw.id,
    nome: raw.nome,
    email: raw.email,
    telefone: raw.telefone,
    perfilId: raw.perfilId,
    perfilNome: raw.perfil?.nome ?? raw.perfilNome ?? '',
    status: (raw.status as UserStatus) ?? 'ativo',
    criadoEm: raw.createdAt ?? raw.criadoEm ?? '',
  };
}

// ---------------------------------------------------------------------------
// Funções públicas
// ---------------------------------------------------------------------------

/**
 * Lista usuários com paginação e filtros.
 * GET /api/users?page=&limit=&search=&status=&perfilId=
 */
export async function fetchUsersFromApi(params: FetchUsersParams = {}): Promise<PaginatedUsers> {
  const qs = new URLSearchParams();
  if (params.page !== undefined) qs.set('page', String(params.page));
  if (params.limit !== undefined) qs.set('limit', String(params.limit));
  if (params.search) qs.set('search', params.search);
  if (params.status) qs.set('status', params.status);
  if (params.perfilId) qs.set('perfilId', params.perfilId);

  const endpoint = `/users${qs.toString() ? `?${qs.toString()}` : ''}`;
  const response = await api.get<any>(endpoint);

  return {
    data: (response.data ?? []).map(mapApiUserToUser),
    page: response.page ?? 1,
    limit: response.limit ?? 10,
    total: response.total ?? 0,
    totalPages: response.totalPages ?? 1,
  };
}

/**
 * Cria um novo usuário.
 * POST /api/users
 */
export async function createUserApi(dto: CreateUserPayload): Promise<User> {
  const raw = await api.post<any>('/users', dto);
  return mapApiUserToUser(raw);
}

/**
 * Atualiza parcialmente um usuário existente.
 * PATCH /api/users/:id
 */
export async function updateUserApi(id: string, dto: UpdateUserPayload): Promise<User> {
  const raw = await api.patch<any>(`/users/${id}`, dto);
  return mapApiUserToUser(raw);
}

/**
 * Remove um usuário pelo ID.
 * DELETE /api/users/:id
 */
export async function deleteUserApi(id: string): Promise<void> {
  await api.delete<any>(`/users/${id}`);
}
