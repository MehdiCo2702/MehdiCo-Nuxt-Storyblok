<template>
  <div class="relative" v-click-outside="closeDropdown">
    <button
      type="button"
      class="nav-link relative flex items-center gap-2 rounded-lg py-2 font-medium text-base-content hover:text-primary transition-all duration-300"
      :class="{
        'nav-link-active': isOpen,
        'text-primary': hasActiveChild
      }"
      @click="toggleDropdown"
      :aria-expanded="isOpen"
      :aria-controls="`dropdown-${id}`"
    >
      <span class="font-medium">{{ title }}</span>
      <Icon
        name="heroicons:chevron-down"
        class="w-4 h-4 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
      <span class="nav-line"></span>
    </button>

    <Transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div
        v-if="isOpen"
        :id="`dropdown-${id}`"
        class="absolute z-50 mt-2 w-56 rounded-lg bg-base-100 shadow-lg ring-1 ring-base-content/5"
        role="menu"
      >
        <div class="pb-1" role="none">
          <NuxtLink
            v-for="item in items"
            :key="item.slug"
            :to="item.to || '/service/' + item.slug"
            class="nav-link relative block px-4 py-2 rounded-t-lg w-full text-sm transition-all duration-300 ease-out"
            :class="[
              isActive(item) 
                ? 'bg-primary/10 text-primary font-medium' 
                : 'text-base-content/80 hover:text-base-content'
            ]"
            role="menuitem"
            @click="closeDropdown"
          >
            {{ item.label || capitalize(item.slug) }}
            <span class="nav-line"></span>
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface DropdownItem {
  slug: string;
  to?: string;
  label?: string;
}

interface Props {
  title: string;
  items: DropdownItem[];
  id?: string;
}

// Extend HTMLElement to include our custom event
declare module '@vue/runtime-dom' {
  interface HTMLElement {
    clickOutsideEvent?: (event: Event) => void;
  }
}

const props = withDefaults(defineProps<Props>(), {
  id: () => Math.random().toString(36).substring(2, 9),
});

const route = useRoute();
const isOpen = ref(false);

const isActive = (item: DropdownItem): boolean => {
  const itemPath = item.to || '/' + item.slug;
  return route.path === itemPath;
};

const hasActiveChild = computed(() => {
  return props.items.some(item => isActive(item));
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const closeDropdown = () => {
  isOpen.value = false;
};

const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Click outside directive with proper typing
const vClickOutside = {
  mounted(el: HTMLElement, binding: { value: (event: Event) => void }) {
    // @ts-ignore
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value(event);
      }
    };
    // @ts-ignore
    document.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted(el: HTMLElement) {
    // @ts-ignore
    if (el.clickOutsideEvent) {
      // @ts-ignore
      document.removeEventListener('click', el.clickOutsideEvent);
    }
  },
};
</script>

<style lang="scss" scoped>
.nav-link {
  display: flex;
  transform: translateY(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-2px);

    .nav-line {
      transform: scaleX(1);
      opacity: 1;
    }
  }
}

.nav-line {
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-primary);
  transform: scaleX(0);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

// Add active state styles
.router-link-active {
  .nav-line {
    transform: scaleX(1);
    opacity: 1;
  }
}

.nav-link-active {
  .nav-line {
    transform: scaleX(1);
    opacity: 1;
  }
}
</style>