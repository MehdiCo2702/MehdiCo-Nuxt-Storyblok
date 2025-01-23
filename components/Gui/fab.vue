<template>
  <div>
    <div class="fixed bottom-6 sm:bottom-4 left-4 flex flex-col items-center space-y-2 z-50">

      <!-- fullscreen clickable backdrop - when clicked close the fab -->
      <div v-show="fabOpen" class="fixed inset-0 transition-opacity duration-300 ease-in-out z-40"
        @click="toggleFab"></div>

      <div v-for="(button, index) in fabButtons" :key="index" :class="['fab-button z-50', { 'fab-open': fabOpen }]"
        :style="button.style">
        <button @click="button.function" class="btn btn-circle btn-accent btn-lg flex items-center justify-center shadowClass hover:scale-110 relative">
          <Icon :name="button.icon" size="1.5rem" />
          <span class="cstmTooltip" :class="
            {'cstmTooltip-left': parseInt(button.style.left) > 100, 
            'cstmTooltip-right': parseInt(button.style.left) <= 100}
          ">
            {{ button.title }}
          </span>
        </button>
      </div>
      <button class="bg-accent rounded-full w-12 h-12 text-white flex items-center justify-center shadowClass z-50" @click="toggleFab">
        <Icon id="closed" class="transition-all duration-300 ease-in-out"
          :class="{ 'rotate-45': fabOpen, 'rotate-0': !fabOpen }" name="mdi:plus" size="2rem" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>

const fabOpen = ref(false);
const theme = useThemeStore();
const toggleTheme = () => theme.toggleTheme();
const isDark = computed(() => theme.isDark);
const router = useRouter();

const darkLight = computed(() => (isDark.value ? 'Light Mode' : 'Dark Mode'));

const fabButtons = computed(() => [
  {
    title: darkLight,
    function: toggleTheme,
    icon: isDark.value ? 'ph:moon-fill' : 'ph:sun-fill',
    style: { bottom: '80px', left: '10px', transitionDelay: '0.1s' }
  },
  {
    title: 'Contact',
    function: scrollToContact,
    icon: 'mdi:chat',
    style: { bottom: '60px', left: '60px', transitionDelay: '0.2s' }
  },
  {
    title: 'FAQ',
    function: () => router.push('/faq'),
    icon: 'wpf:faq',
    style: { bottom: '10px', left: '80px', transitionDelay: '0.3s' }
  }
]);

function scrollToContact() {
  if (window.location.pathname === '/') {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    // Change the route hash
    router.push({ hash: '#contact' });
  } else {
    router.push({ path: '/', hash: '#contact' });
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  }
}

const toggleFab = () => {
  fabOpen.value = !fabOpen.value;
  if (fabOpen.value) {
    document.body.classList.add('no-scroll');
  } else {
    document.body.classList.remove('no-scroll');
  }
};

onMounted(() => {
  if (fabOpen.value) {
    document.body.classList.add('no-scroll');
  }
});

onBeforeUnmount(() => {
  document.body.classList.remove('no-scroll');
});
</script>

<style scoped lang="scss">
.shadowClass {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.fab-button {
  position: absolute;
  transition: transform 0.3s ease, opacity 0.3s ease;
  opacity: 0;
  transform: scale(0);
}

.fab-open {
  opacity: 1;
  transform: scale(1);
}

.no-scroll {
  overflow: hidden;
}

.cstmTooltip {
  visibility: hidden;
  background-color: black;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  border-bottom-left-radius: 0;
  padding: 5px;
  position: absolute;
  z-index: 1;
  bottom: 125%; /* Position the tooltip above the button */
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
    left: 0px; /* Arrow at the bottom left of the tooltip */
    margin-left: 0;
    border-width: 14px 14px 10px 0px;
    border-style: solid;
    border-color: black transparent transparent transparent;
  }
}

.cstmTooltip-left {
  left: auto;
  right: 100%;
  margin-left: 0;
  margin-right: 50px;
}

.cstmTooltip-right {
  left: 100%;
  margin-left: 0px;
}

.btn:hover .cstmTooltip {
  visibility: visible;
  opacity: 1;
}

</style>