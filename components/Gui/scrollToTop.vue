<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/components/Gui/scrollToTop.vue -->
<template>
  <div>
    <transition name="fade">
      <button
        v-show="isVisible"
        @click="scrollToTop"
        class="fixed z-10 bottom-6 sm:bottom-4 right-4 bg-accent text-white rounded-full p-2 shadow-lg transition-opacity duration-300 ease-in-out"
      >
        <Icon name="mdi:arrow-up" size="2rem" />
        <span class="cstmTooltip cstmTooltip-left">
            Scroll to top
          </span>
      </button>
    </transition>
  </div>
</template>

<script lang="ts" setup>
const isVisible = ref(false);

const handleScroll = () => {
  isVisible.value = window.scrollY > 800;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.fixed {
  position: fixed;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.cstmTooltip {
  visibility: hidden;
  background-color: black;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  border-bottom-right-radius: 0;
  padding: 5px;
  position: absolute;
  z-index: 1;
  bottom: 150%; /* Position the tooltip above the button */
  left: 50%;
  margin-left: -60px;
  opacity: 0;
  transition: opacity 0.3s;
  width: 120px;

  /* Tooltip arrow */
  &::after {
    content: '';
    position: absolute;
    top: 100%; /* Arrow at the bottom of the tooltip */
    right: 0px; /* Arrow at the bottom left of the tooltip */
    margin-left: 0;
    border-width: 14px 0px 10px 14px;
    border-style: solid;
    border-color: black transparent transparent transparent;
  }
}

.cstmTooltip-left {
  left: auto;
  right: 50%;
  margin-left: 0;
  margin-right: 0px;
}

.cstmTooltip-right {
  left: 100%;
  margin-left: 0px;
}

button:hover .cstmTooltip {
  visibility: visible;
  opacity: 1;
}

</style>