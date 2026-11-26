import { useAppContext } from '../context/AppContext';
import {
  Functionality,
  CreateFunctionalityDTO,
  UpdateFunctionalityDTO,
  FunctionalityStatus,
} from '../types/functionality';

export function useFunctionalities() {
  const {
    state,
    dispatch,
    filteredFunctionalities,
    availableModules,
    handleSaveFunctionality,
    handleDeleteFunctionality,
  } = useAppContext();

  const functionalityDispatch = (action: { type: string; payload?: unknown }) => {
    switch (action.type) {
      case 'SET_SEARCH':
        dispatch({ type: 'SET_FUNCTIONALITY_SEARCH', payload: action.payload as string });
        break;
      case 'SET_STATUS_FILTER':
        dispatch({
          type: 'SET_FUNCTIONALITY_STATUS_FILTER',
          payload: action.payload as 'todos' | FunctionalityStatus,
        });
        break;
      case 'SET_MODULE_FILTER':
        dispatch({ type: 'SET_FUNCTIONALITY_MODULE_FILTER', payload: action.payload as string });
        break;
      case 'OPEN_CREATE':
        dispatch({ type: 'OPEN_FUNCTIONALITY_CREATE' });
        break;
      case 'OPEN_EDIT':
        dispatch({ type: 'OPEN_FUNCTIONALITY_EDIT', payload: action.payload as Functionality });
        break;
      case 'CLOSE_FORM':
        dispatch({ type: 'CLOSE_FUNCTIONALITY_FORM' });
        break;
      case 'OPEN_DELETE':
        dispatch({ type: 'OPEN_FUNCTIONALITY_DELETE', payload: action.payload as Functionality });
        break;
      case 'CLOSE_DELETE':
        dispatch({ type: 'CLOSE_FUNCTIONALITY_DELETE' });
        break;
      case 'CLEAR_NOTIFICATION':
        dispatch({ type: 'CLEAR_FUNCTIONALITY_NOTIFICATION' });
        break;
      default:
        break;
    }
  };

  return {
    state: {
      functionalities: state.functionalities,
      filters: state.functionalityFilters,
      isFormOpen: state.isFunctionalityFormOpen,
      editingFunctionality: state.editingFunctionality,
      functionalityToDelete: state.functionalityToDelete,
      formErrors: state.functionalityFormErrors,
      isSubmitting: state.isFunctionalitySubmitting,
      notification: state.functionalityNotification,
    },
    filteredFunctionalities,
    availableModules,
    dispatch: functionalityDispatch,
    handleSaveFunctionality: (data: CreateFunctionalityDTO | UpdateFunctionalityDTO) =>
      handleSaveFunctionality(data),
    handleDeleteFunctionality: (id: string) => handleDeleteFunctionality(id),
  };
}
