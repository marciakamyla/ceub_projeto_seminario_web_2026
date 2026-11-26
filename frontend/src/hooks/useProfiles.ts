import { useAppContext } from '../context/AppContext';
import { Profile, CreateProfileDTO, UpdateProfileDTO, ProfileStatus } from '../types/profile';

export function useProfiles() {
  const {
    state,
    dispatch,
    filteredProfiles,
    availableFunctionalitiesRefs,
    handleSaveProfile,
    handleDeleteProfile,
  } = useAppContext();

  const profileDispatch = (action: { type: string; payload?: unknown }) => {
    switch (action.type) {
      case 'SET_SEARCH':
        dispatch({ type: 'SET_PROFILE_SEARCH', payload: action.payload as string });
        break;
      case 'SET_STATUS_FILTER':
        dispatch({ type: 'SET_PROFILE_STATUS_FILTER', payload: action.payload as 'todos' | ProfileStatus });
        break;
      case 'OPEN_CREATE':
        dispatch({ type: 'OPEN_PROFILE_CREATE' });
        break;
      case 'OPEN_EDIT':
        dispatch({ type: 'OPEN_PROFILE_EDIT', payload: action.payload as Profile });
        break;
      case 'CLOSE_FORM':
        dispatch({ type: 'CLOSE_PROFILE_FORM' });
        break;
      case 'OPEN_DELETE':
        dispatch({ type: 'OPEN_PROFILE_DELETE', payload: action.payload as Profile });
        break;
      case 'CLOSE_DELETE':
        dispatch({ type: 'CLOSE_PROFILE_DELETE' });
        break;
      case 'CLEAR_NOTIFICATION':
        dispatch({ type: 'CLEAR_PROFILE_NOTIFICATION' });
        break;
      default:
        break;
    }
  };

  return {
    state: {
      profiles: state.profiles,
      filters: state.profileFilters,
      isFormOpen: state.isProfileFormOpen,
      editingProfile: state.editingProfile,
      profileToDelete: state.profileToDelete,
      formErrors: state.profileFormErrors,
      isSubmitting: state.isProfileSubmitting,
      notification: state.profileNotification,
    },
    filteredProfiles,
    availableFunctionalities: availableFunctionalitiesRefs,
    dispatch: profileDispatch,
    handleSaveProfile: (data: CreateProfileDTO | UpdateProfileDTO) => handleSaveProfile(data),
    handleDeleteProfile: (id: string) => handleDeleteProfile(id),
  };
}
