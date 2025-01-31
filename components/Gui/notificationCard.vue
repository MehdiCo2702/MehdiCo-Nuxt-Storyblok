<template>

<div>

  <!-- Overlay -->
  <div
    :class="[
      'fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]',
      notificationStore.isVisible ? 'block' : 'hidden',
    ]"
    @keydown.esc="handleClose"
    @click="handleClose"
  ></div>
  
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="transform scale-95 opacity-0"
    enter-to-class="transform scale-100 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="transform scale-100 opacity-100"
    leave-to-class="transform scale-95 opacity-0"
  >
    <div
      v-if="notificationStore.isVisible"
      class="fixed inset-0 z-[101] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <!-- Notification Card -->
      <div
        class="relative w-full max-w-md rounded-lg bg-base-100 p-6 shadow-xl"
        :class="{
          'border-2 border-success': notificationStore.type === 'success',
          'border-2 border-error': notificationStore.type === 'error',
          'border-2 border-primary': notificationStore.type === 'loading',
        }"
        ref="notificationRef"
        @keydown.esc="handleClose"
        tabindex="0"
      >
        <!-- Icon Section -->
        <div class="mb-4 flex justify-center">
          <div v-if="notificationStore.type === 'loading'" class="loading-spinner">
            <Icon
              name="eos-icons:loading"
              class="h-12 w-12 animate-spin text-primary"
            />
          </div>
          <Icon
            v-else-if="notificationStore.type === 'success'"
            name="mdi:check-circle"
            class="h-12 w-12 text-success"
          />
          <Icon
            v-else-if="notificationStore.type === 'error'"
            name="mdi:alert-circle"
            class="h-12 w-12 text-error"
          />
        </div>

        <!-- Message -->
        <div class="text-center">
          <p class="text-lg font-medium text-base-content">
            {{ notificationStore.message }}
          </p>
        </div>

        <!-- Actions -->
        <div class="mt-6 flex justify-center gap-4">
          <button
            v-if="notificationStore.type === 'error' && notificationStore.canRetry"
            class="btn btn-primary"
            @click="handleRetry"
          >
            Erneut versuchen
          </button>
          <button
            v-if="notificationStore.type !== 'loading'"
            class="btn"
            @click="handleClose"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  </Transition>

</div>

</template>

<script lang="ts" setup>
import type { NotificationProps } from '~/types/notification';

const props = defineProps<NotificationProps>();
const notificationStore = useNotificationStore();
const notificationRef = ref<HTMLElement | null>(null);
const originalOverflow = ref<string>('');

// Watch for changes in notification visibility
// watch(() => notificationStore.isVisible, (isVisible) => {
//   if (isVisible) {
//     // Store original overflow value
//     originalOverflow.value = document.body.style.overflow;
//     // Prevent scrolling when modal is open
//     document.body.style.overflow = 'hidden';
//   } else {
//     // Restore original overflow value
//     document.body.style.overflow = originalOverflow.value;
//   }
// });

// Handle keyboard navigation and accessibility
onMounted(() => {
  if (notificationRef.value) {
    notificationRef.value.focus();
  }
});

onUnmounted(() => {
  // Ensure we restore the original overflow state when component is unmounted
  document.body.style.overflow = originalOverflow.value;
});

const handleClose = () => {
  notificationStore.hide();
  props.onClose?.();
};

const handleRetry = () => {
  props.onRetry?.();
};
</script>

<style scoped>
.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>