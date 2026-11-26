import { useAppContext } from '../context/AppContext';
import { User, CreateUserDTO, UpdateUserDTO, UserStatus } from '../types/user';

export function useUsers() {
  const {
    state,
    dispatch,
    filteredUsers,
    handleSaveUser,
    handleDeleteUser,
  } = useAppContext();

  const userDispatch = (action: { type: string; payload?: unknown }) => {
    switch (action.type) {
      case 'SET_SEARCH':
        dispatch({ type: 'SET_USER_SEARCH', payload: action.payload as string });
        break;
      case 'SET_STATUS_FILTER':
        dispatch({ type: 'SET_USER_STATUS_FILTER', payload: action.payload as 'todos' | UserStatus });
        break;
      case 'OPEN_CREATE':
        dispatch({ type: 'OPEN_USER_CREATE' });
        break;
      case 'OPEN_EDIT':
        dispatch({ type: 'OPEN_USER_EDIT', payload: action.payload as User });
        break;
      case 'CLOSE_FORM':
        dispatch({ type: 'CLOSE_USER_FORM' });
        break;
      case 'OPEN_DELETE':
        dispatch({ type: 'OPEN_USER_DELETE', payload: action.payload as User });
        break;
      case 'CLOSE_DELETE':
        dispatch({ type: 'CLOSE_USER_DELETE' });
        break;
      case 'CLEAR_NOTIFICATION':
        dispatch({ type: 'CLEAR_USER_NOTIFICATION' });
        break;
      default:
        break;
    }
  };

  return {
    state: {
      users: state.users,
      filters: state.userFilters,
      isFormOpen: state.isUserFormOpen,
      editingUser: state.editingUser,
      userToDelete: state.userToDelete,
      formErrors: state.userFormErrors,
      isSubmitting: state.isUserSubmitting,
      notification: state.userNotification,
    },
    filteredUsers,
    profiles: state.profiles.map((p) => ({
      id: p.id,
      nome: p.nome,
      descricao: p.descricao,
    })),
    dispatch: userDispatch,
    handleSaveUser: (data: CreateUserDTO | UpdateUserDTO) => handleSaveUser(data),
    handleDeleteUser: (id: string) => handleDeleteUser(id),
  };
}
