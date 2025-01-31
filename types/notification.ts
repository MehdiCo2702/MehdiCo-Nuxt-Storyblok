export type NotificationType = 'success' | 'error' | 'loading' | 'validation' | null;

export interface NotificationState {
  isVisible: boolean;
  type: NotificationType;
  message: string;
  isLoading: boolean;
  canRetry: boolean;
}

export interface NotificationProps {
  onClose?: () => void;
  onRetry?: () => void;
}