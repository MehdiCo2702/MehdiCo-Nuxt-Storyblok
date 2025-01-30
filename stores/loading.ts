import { defineStore } from 'pinia'


interface LoadingState {
  isLoading: boolean;
  isLoaded: boolean;
  showSuccess: boolean;
  successMessage: string;
  showError: boolean;
  errorMessage: string;
}

export const useLoadingStore = defineStore({
  id: 'loadingStore',
  state: (): LoadingState => ({
    isLoading: true,
    isLoaded: false,
    showSuccess: false,
    successMessage: '',
    showError: false,
    errorMessage: '',
  }),
  actions: {
    setLoading(state: boolean) {
      this.isLoading = state
      this.isLoaded = false
    },
    setLoaded(state: boolean) {
      this.isLoading = false
      this.isLoaded = state
    },
    setShowSuccess(show: boolean, message: string = '') {
      this.showSuccess = show
      this.successMessage = message
    },
    setShowError(show: boolean, message: string = '') {
      this.showError = show
      this.errorMessage = message
    }
  }
})