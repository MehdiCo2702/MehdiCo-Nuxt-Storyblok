import { defineStore } from 'pinia';
import type { NotificationState, NotificationType } from '~/types/notification';

export const useNotificationStore = defineStore('notificationStore', {
  state: (): NotificationState => ({
    isVisible: false,
    type: null,
    message: '',
    isLoading: false,
    canRetry: false,
  }),
  
  actions: {
    show(type: NotificationType, message: string) {
      this.type = type;
      this.message = message;
      this.isVisible = true;
    },
    
    hide() {
      this.isVisible = false;
      this.type = null;
      this.message = '';
      this.isLoading = false;
      this.canRetry = false;
    },
    
    setLoading(loading: boolean) {
      this.isLoading = loading;
    },
    
    setCanRetry(canRetry: boolean) {
      this.canRetry = canRetry;
    },
    closeNotification() {
      if(!this.isLoading) {
        this.hide();
      }
    }
  },
});