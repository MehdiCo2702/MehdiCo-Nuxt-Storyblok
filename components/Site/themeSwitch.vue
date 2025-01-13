<template>
  <button
    @click="toggleTheme"
    class="relative inline-flex h-10 w-10 items-center justify-center rounded-lg bg-base-200 transition-colors hover:bg-base-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
      mode="out-in"
    >
      <Icon
        v-if="isDark"
        name="ph:moon-fill"
        class="h-5 w-5 text-primary"
      />
      <Icon
        v-else
        name="ph:sun-fill"
        class="h-5 w-5 text-primary"
      />
    </transition>
  </button>
</template>

<script setup>
const theme = useThemeStore();
const toggleTheme = () => theme.toggleTheme();
const isDark = ref(theme.isDark);
watch(() => theme.isDark, (value) => {
  isDark.value = value;
});
</script>