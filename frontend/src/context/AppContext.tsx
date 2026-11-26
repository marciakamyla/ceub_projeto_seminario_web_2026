import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, CreateUserDTO, UpdateUserDTO, UserFilters, UserFormErrors } from '../types/user';
import {
  Profile,
  CreateProfileDTO,
  UpdateProfileDTO,
  ProfileFilters,
  ProfileFormErrors,
  FunctionalityRef,
} from '../types/profile';
import {
  Functionality,
  CreateFunctionalityDTO,
  UpdateFunctionalityDTO,
  FunctionalityFilters,
  FunctionalityFormErrors,
} from '../types/functionality';

import { INITIAL_IN_MEMORY_USERS, validateUserData, filterUsers } from '../services/userService';
import { INITIAL_IN_MEMORY_PROFILES, validateProfileData, filterProfiles } from '../services/profileService';
import {
  INITIAL_IN_MEMORY_FUNCTIONALITIES,
  AVAILABLE_MODULES,
  validateFunctionalityData,
  filterFunctionalities,
} from '../services/functionalityService';

interface AppState {
  // Usuários
  users: User[];
  userFilters: UserFilters;
  isUserFormOpen: boolean;
  editingUser: User | null;
  userToDelete: User | null;
  userFormErrors: UserFormErrors;
  isUserSubmitting: boolean;
  userNotification: { type: 'success' | 'error'; message: string } | null;

  // Perfis
  profiles: Profile[];
  profileFilters: ProfileFilters;
  isProfileFormOpen: boolean;
  editingProfile: Profile | null;
  profileToDelete: Profile | null;
  profileFormErrors: ProfileFormErrors;
  isProfileSubmitting: boolean;
  profileNotification: { type: 'success' | 'error'; message: string } | null;

  // Funcionalidades
  functionalities: Functionality[];
  functionalityFilters: FunctionalityFilters;
  isFunctionalityFormOpen: boolean;
  editingFunctionality: Functionality | null;
  functionalityToDelete: Functionality | null;
  functionalityFormErrors: FunctionalityFormErrors;
  isFunctionalitySubmitting: boolean;
  functionalityNotification: { type: 'success' | 'error'; message: string } | null;
}

type AppAction =
  // Usuários Actions
  | { type: 'SET_USER_SEARCH'; payload: string }
  | { type: 'SET_USER_STATUS_FILTER'; payload: 'todos' | 'ativo' | 'inativo' }
  | { type: 'OPEN_USER_CREATE' }
  | { type: 'OPEN_USER_EDIT'; payload: User }
  | { type: 'CLOSE_USER_FORM' }
  | { type: 'OPEN_USER_DELETE'; payload: User }
  | { type: 'CLOSE_USER_DELETE' }
  | { type: 'SET_USER_SUBMITTING'; payload: boolean }
  | { type: 'SET_USER_ERRORS'; payload: UserFormErrors }
  | { type: 'SAVE_USER_SUCCESS'; payload: { user: User; isEdit: boolean } }
  | { type: 'DELETE_USER_SUCCESS'; payload: string }
  | { type: 'CLEAR_USER_NOTIFICATION' }

  // Perfis Actions
  | { type: 'SET_PROFILE_SEARCH'; payload: string }
  | { type: 'SET_PROFILE_STATUS_FILTER'; payload: 'todos' | 'ativo' | 'inativo' }
  | { type: 'OPEN_PROFILE_CREATE' }
  | { type: 'OPEN_PROFILE_EDIT'; payload: Profile }
  | { type: 'CLOSE_PROFILE_FORM' }
  | { type: 'OPEN_PROFILE_DELETE'; payload: Profile }
  | { type: 'CLOSE_PROFILE_DELETE' }
  | { type: 'SET_PROFILE_SUBMITTING'; payload: boolean }
  | { type: 'SET_PROFILE_ERRORS'; payload: ProfileFormErrors }
  | { type: 'SAVE_PROFILE_SUCCESS'; payload: { profile: Profile; isEdit: boolean } }
  | { type: 'DELETE_PROFILE_SUCCESS'; payload: string }
  | { type: 'CLEAR_PROFILE_NOTIFICATION' }

  // Funcionalidades Actions
  | { type: 'SET_FUNCTIONALITY_SEARCH'; payload: string }
  | { type: 'SET_FUNCTIONALITY_STATUS_FILTER'; payload: 'todos' | 'ativo' | 'inativo' }
  | { type: 'SET_FUNCTIONALITY_MODULE_FILTER'; payload: string }
  | { type: 'OPEN_FUNCTIONALITY_CREATE' }
  | { type: 'OPEN_FUNCTIONALITY_EDIT'; payload: Functionality }
  | { type: 'CLOSE_FUNCTIONALITY_FORM' }
  | { type: 'OPEN_FUNCTIONALITY_DELETE'; payload: Functionality }
  | { type: 'CLOSE_FUNCTIONALITY_DELETE' }
  | { type: 'SET_FUNCTIONALITY_SUBMITTING'; payload: boolean }
  | { type: 'SET_FUNCTIONALITY_ERRORS'; payload: FunctionalityFormErrors }
  | { type: 'SAVE_FUNCTIONALITY_SUCCESS'; payload: { functionality: Functionality; isEdit: boolean } }
  | { type: 'DELETE_FUNCTIONALITY_SUCCESS'; payload: string }
  | { type: 'CLEAR_FUNCTIONALITY_NOTIFICATION' };

const initialAppState: AppState = {
  users: INITIAL_IN_MEMORY_USERS,
  userFilters: { search: '', status: 'todos' },
  isUserFormOpen: false,
  editingUser: null,
  userToDelete: null,
  userFormErrors: {},
  isUserSubmitting: false,
  userNotification: null,

  profiles: INITIAL_IN_MEMORY_PROFILES,
  profileFilters: { search: '', status: 'todos' },
  isProfileFormOpen: false,
  editingProfile: null,
  profileToDelete: null,
  profileFormErrors: {},
  isProfileSubmitting: false,
  profileNotification: null,

  functionalities: INITIAL_IN_MEMORY_FUNCTIONALITIES,
  functionalityFilters: { search: '', modulo: 'todos', status: 'todos' },
  isFunctionalityFormOpen: false,
  editingFunctionality: null,
  functionalityToDelete: null,
  functionalityFormErrors: {},
  isFunctionalitySubmitting: false,
  functionalityNotification: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    // --- USUÁRIOS ---
    case 'SET_USER_SEARCH':
      return { ...state, userFilters: { ...state.userFilters, search: action.payload } };
    case 'SET_USER_STATUS_FILTER':
      return { ...state, userFilters: { ...state.userFilters, status: action.payload } };
    case 'OPEN_USER_CREATE':
      return { ...state, isUserFormOpen: true, editingUser: null, userFormErrors: {} };
    case 'OPEN_USER_EDIT':
      return { ...state, isUserFormOpen: true, editingUser: action.payload, userFormErrors: {} };
    case 'CLOSE_USER_FORM':
      return { ...state, isUserFormOpen: false, editingUser: null, userFormErrors: {}, isUserSubmitting: false };
    case 'OPEN_USER_DELETE':
      return { ...state, userToDelete: action.payload };
    case 'CLOSE_USER_DELETE':
      return { ...state, userToDelete: null };
    case 'SET_USER_SUBMITTING':
      return { ...state, isUserSubmitting: action.payload };
    case 'SET_USER_ERRORS':
      return { ...state, userFormErrors: action.payload, isUserSubmitting: false };
    case 'SAVE_USER_SUCCESS': {
      const { user, isEdit } = action.payload;
      const updatedUsers = isEdit
        ? state.users.map((u) => (u.id === user.id ? user : u))
        : [user, ...state.users];
      return {
        ...state,
        users: updatedUsers,
        isUserFormOpen: false,
        editingUser: null,
        userFormErrors: {},
        isUserSubmitting: false,
        userNotification: {
          type: 'success',
          message: isEdit ? `Usuário "${user.nome}" atualizado com sucesso!` : `Usuário "${user.nome}" cadastrado com sucesso!`,
        },
      };
    }
    case 'DELETE_USER_SUCCESS': {
      const deletedUser = state.users.find((u) => u.id === action.payload);
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
        userToDelete: null,
        userNotification: {
          type: 'success',
          message: `Usuário "${deletedUser?.nome || ''}" excluído com sucesso!`,
        },
      };
    }
    case 'CLEAR_USER_NOTIFICATION':
      return { ...state, userNotification: null };

    // --- PERFIS ---
    case 'SET_PROFILE_SEARCH':
      return { ...state, profileFilters: { ...state.profileFilters, search: action.payload } };
    case 'SET_PROFILE_STATUS_FILTER':
      return { ...state, profileFilters: { ...state.profileFilters, status: action.payload } };
    case 'OPEN_PROFILE_CREATE':
      return { ...state, isProfileFormOpen: true, editingProfile: null, profileFormErrors: {} };
    case 'OPEN_PROFILE_EDIT':
      return { ...state, isProfileFormOpen: true, editingProfile: action.payload, profileFormErrors: {} };
    case 'CLOSE_PROFILE_FORM':
      return { ...state, isProfileFormOpen: false, editingProfile: null, profileFormErrors: {}, isProfileSubmitting: false };
    case 'OPEN_PROFILE_DELETE':
      return { ...state, profileToDelete: action.payload };
    case 'CLOSE_PROFILE_DELETE':
      return { ...state, profileToDelete: null };
    case 'SET_PROFILE_SUBMITTING':
      return { ...state, isProfileSubmitting: action.payload };
    case 'SET_PROFILE_ERRORS':
      return { ...state, profileFormErrors: action.payload, isProfileSubmitting: false };
    case 'SAVE_PROFILE_SUCCESS': {
      const { profile, isEdit } = action.payload;
      const updatedProfiles = isEdit
        ? state.profiles.map((p) => (p.id === profile.id ? profile : p))
        : [profile, ...state.profiles];

      // INTEGRAÇÃO: Atualizar perfilNome em usuários vinculados
      const updatedUsers = state.users.map((u) =>
        u.perfilId === profile.id ? { ...u, perfilNome: profile.nome } : u
      );

      return {
        ...state,
        profiles: updatedProfiles,
        users: updatedUsers,
        isProfileFormOpen: false,
        editingProfile: null,
        profileFormErrors: {},
        isProfileSubmitting: false,
        profileNotification: {
          type: 'success',
          message: isEdit ? `Perfil "${profile.nome}" atualizado com sucesso!` : `Perfil "${profile.nome}" cadastrado com sucesso!`,
        },
      };
    }
    case 'DELETE_PROFILE_SUCCESS': {
      const deletedProfile = state.profiles.find((p) => p.id === action.payload);
      const updatedProfiles = state.profiles.filter((p) => p.id !== action.payload);

      // INTEGRAÇÃO: Atualizar perfilNome dos usuários para indicar perfil desvinculado
      const updatedUsers = state.users.map((u) =>
        u.perfilId === action.payload ? { ...u, perfilNome: 'Perfil Desvinculado' } : u
      );

      return {
        ...state,
        profiles: updatedProfiles,
        users: updatedUsers,
        profileToDelete: null,
        profileNotification: {
          type: 'success',
          message: `Perfil "${deletedProfile?.nome || ''}" excluído com sucesso!`,
        },
      };
    }
    case 'CLEAR_PROFILE_NOTIFICATION':
      return { ...state, profileNotification: null };

    // --- FUNCIONALIDADES ---
    case 'SET_FUNCTIONALITY_SEARCH':
      return { ...state, functionalityFilters: { ...state.functionalityFilters, search: action.payload } };
    case 'SET_FUNCTIONALITY_STATUS_FILTER':
      return { ...state, functionalityFilters: { ...state.functionalityFilters, status: action.payload } };
    case 'SET_FUNCTIONALITY_MODULE_FILTER':
      return { ...state, functionalityFilters: { ...state.functionalityFilters, modulo: action.payload } };
    case 'OPEN_FUNCTIONALITY_CREATE':
      return { ...state, isFunctionalityFormOpen: true, editingFunctionality: null, functionalityFormErrors: {} };
    case 'OPEN_FUNCTIONALITY_EDIT':
      return { ...state, isFunctionalityFormOpen: true, editingFunctionality: action.payload, functionalityFormErrors: {} };
    case 'CLOSE_FUNCTIONALITY_FORM':
      return { ...state, isFunctionalityFormOpen: false, editingFunctionality: null, functionalityFormErrors: {}, isFunctionalitySubmitting: false };
    case 'OPEN_FUNCTIONALITY_DELETE':
      return { ...state, functionalityToDelete: action.payload };
    case 'CLOSE_FUNCTIONALITY_DELETE':
      return { ...state, functionalityToDelete: null };
    case 'SET_FUNCTIONALITY_SUBMITTING':
      return { ...state, isFunctionalitySubmitting: action.payload };
    case 'SET_FUNCTIONALITY_ERRORS':
      return { ...state, functionalityFormErrors: action.payload, isFunctionalitySubmitting: false };
    case 'SAVE_FUNCTIONALITY_SUCCESS': {
      const { functionality, isEdit } = action.payload;
      const updatedFuncs = isEdit
        ? state.functionalities.map((f) => (f.id === functionality.id ? functionality : f))
        : [functionality, ...state.functionalities];

      return {
        ...state,
        functionalities: updatedFuncs,
        isFunctionalityFormOpen: false,
        editingFunctionality: null,
        functionalityFormErrors: {},
        isFunctionalitySubmitting: false,
        functionalityNotification: {
          type: 'success',
          message: isEdit
            ? `Funcionalidade "${functionality.nome}" atualizada com sucesso!`
            : `Funcionalidade "${functionality.nome}" cadastrada com sucesso!`,
        },
      };
    }
    case 'DELETE_FUNCTIONALITY_SUCCESS': {
      const deletedFunc = state.functionalities.find((f) => f.id === action.payload);
      const updatedFuncs = state.functionalities.filter((f) => f.id !== action.payload);

      // INTEGRAÇÃO CRUCIAL: Remove a funcionalidade excluída de todos os perfis associados, evitando referências órfãs
      const updatedProfiles = state.profiles.map((p) => ({
        ...p,
        funcionalidades: p.funcionalidades.filter((id) => id !== action.payload),
      }));

      return {
        ...state,
        functionalities: updatedFuncs,
        profiles: updatedProfiles,
        functionalityToDelete: null,
        functionalityNotification: {
          type: 'success',
          message: `Funcionalidade "${deletedFunc?.nome || ''}" excluída com sucesso!`,
        },
      };
    }
    case 'CLEAR_FUNCTIONALITY_NOTIFICATION':
      return { ...state, functionalityNotification: null };

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;

  // Handlers Usuários
  filteredUsers: User[];
  handleSaveUser: (data: CreateUserDTO | UpdateUserDTO) => boolean;
  handleDeleteUser: (id: string) => void;

  // Handlers Perfis
  filteredProfiles: Profile[];
  availableFunctionalitiesRefs: FunctionalityRef[];
  handleSaveProfile: (data: CreateProfileDTO | UpdateProfileDTO) => boolean;
  handleDeleteProfile: (id: string) => void;

  // Handlers Funcionalidades
  filteredFunctionalities: Functionality[];
  availableModules: string[];
  handleSaveFunctionality: (data: CreateFunctionalityDTO | UpdateFunctionalityDTO) => boolean;
  handleDeleteFunctionality: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  // Derivados de Usuários
  const filteredUsers = filterUsers(state.users, state.userFilters);

  const handleSaveUser = (data: CreateUserDTO | UpdateUserDTO): boolean => {
    dispatch({ type: 'SET_USER_SUBMITTING', payload: true });
    const isEdit = Boolean('id' in data && data.id);
    const editingId = isEdit ? (data as UpdateUserDTO).id : undefined;

    const validation = validateUserData(data, state.users, editingId);
    if (!validation.isValid) {
      dispatch({ type: 'SET_USER_ERRORS', payload: validation.errors });
      return false;
    }

    const perfil = state.profiles.find((p) => p.id === data.perfilId);
    const perfilNome = perfil ? perfil.nome : 'Não informado';

    const user: User = {
      id: isEdit ? (data as UpdateUserDTO).id : `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nome: data.nome.trim(),
      email: data.email.trim(),
      telefone: data.telefone.trim(),
      perfilId: data.perfilId,
      perfilNome,
      status: data.status,
      criadoEm: isEdit && state.editingUser ? state.editingUser.criadoEm : new Date().toISOString(),
    };

    dispatch({ type: 'SAVE_USER_SUCCESS', payload: { user, isEdit } });
    return true;
  };

  const handleDeleteUser = (id: string) => {
    dispatch({ type: 'DELETE_USER_SUCCESS', payload: id });
  };

  // Derivados de Perfis
  const filteredProfiles = filterProfiles(state.profiles, state.profileFilters);

  // Mapeia as funcionalidades ativas e cadastradas para referência de Perfis
  const availableFunctionalitiesRefs: FunctionalityRef[] = state.functionalities.map((f) => ({
    id: f.id,
    nome: f.nome,
    modulo: f.modulo,
    descricao: f.descricao,
  }));

  const handleSaveProfile = (data: CreateProfileDTO | UpdateProfileDTO): boolean => {
    dispatch({ type: 'SET_PROFILE_SUBMITTING', payload: true });
    const isEdit = Boolean('id' in data && data.id);
    const editingId = isEdit ? (data as UpdateProfileDTO).id : undefined;

    const validation = validateProfileData(data, state.profiles, editingId);
    if (!validation.isValid) {
      dispatch({ type: 'SET_PROFILE_ERRORS', payload: validation.errors });
      return false;
    }

    const profile: Profile = {
      id: isEdit ? (data as UpdateProfileDTO).id : `prof-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nome: data.nome.trim(),
      descricao: data.descricao.trim(),
      funcionalidades: data.funcionalidades,
      status: data.status,
      criadoEm: isEdit && state.editingProfile ? state.editingProfile.criadoEm : new Date().toISOString(),
    };

    dispatch({ type: 'SAVE_PROFILE_SUCCESS', payload: { profile, isEdit } });
    return true;
  };

  const handleDeleteProfile = (id: string) => {
    dispatch({ type: 'DELETE_PROFILE_SUCCESS', payload: id });
  };

  // Derivados de Funcionalidades
  const filteredFunctionalities = filterFunctionalities(state.functionalities, state.functionalityFilters);

  // Módulos disponíveis (combina os predefinidos com quaisquer outros inseridos dinamicamente)
  const availableModules = Array.from(
    new Set([...AVAILABLE_MODULES, ...state.functionalities.map((f) => f.modulo)])
  );

  const handleSaveFunctionality = (data: CreateFunctionalityDTO | UpdateFunctionalityDTO): boolean => {
    dispatch({ type: 'SET_FUNCTIONALITY_SUBMITTING', payload: true });
    const isEdit = Boolean('id' in data && data.id);
    const editingId = isEdit ? (data as UpdateFunctionalityDTO).id : undefined;

    const validation = validateFunctionalityData(data, state.functionalities, editingId);
    if (!validation.isValid) {
      dispatch({ type: 'SET_FUNCTIONALITY_ERRORS', payload: validation.errors });
      return false;
    }

    const functionality: Functionality = {
      id: isEdit ? (data as UpdateFunctionalityDTO).id : `func-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nome: data.nome.trim(),
      descricao: data.descricao.trim(),
      modulo: data.modulo.trim(),
      status: data.status,
      criadoEm: isEdit && state.editingFunctionality ? state.editingFunctionality.criadoEm : new Date().toISOString(),
    };

    dispatch({ type: 'SAVE_FUNCTIONALITY_SUCCESS', payload: { functionality, isEdit } });
    return true;
  };

  const handleDeleteFunctionality = (id: string) => {
    dispatch({ type: 'DELETE_FUNCTIONALITY_SUCCESS', payload: id });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        filteredUsers,
        handleSaveUser,
        handleDeleteUser,
        filteredProfiles,
        availableFunctionalitiesRefs,
        handleSaveProfile,
        handleDeleteProfile,
        filteredFunctionalities,
        availableModules,
        handleSaveFunctionality,
        handleDeleteFunctionality,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve ser utilizado dentro de um AppProvider.');
  }
  return context;
}
