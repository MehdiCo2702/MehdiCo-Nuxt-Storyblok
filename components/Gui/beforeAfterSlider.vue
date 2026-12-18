<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/components/Gui/BeforeAfterSlider.vue -->
<template>
  <div class="w-full relative" @mouseup="handleMouseUp" @touchend="handleMouseUp">
    <div
      class="relative w-full max-w-[700px] aspect-[70/45] m-auto overflow-hidden select-none rounded-lg"
      @mousemove="handleMove"
      @mousedown="handleMouseDown"
      @touchmove="handleTouchMove"
      @touchstart="handleTouchStart"
    >
      <img
        :alt="beforeAlt"
        :src="beforeImage"
        :srcset="imageSet(beforeImage)" sizes="(max-width: 700px) 100vw, 700px"
        class="object-cover w-full h-full"
        draggable="false"
        loading="lazy" decoding="async"
      />

      <div
        class="absolute top-0 left-0 right-0 w-full max-w-[700px] aspect-[70/45] m-auto overflow-hidden select-none"
        :style="{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }"
      >
        <img
          :alt="afterAlt"
          :src="afterImage"
          :srcset="imageSet(afterImage)" sizes="(max-width: 700px) 100vw, 700px"
          class="object-cover w-full h-full"
          draggable="false"
          loading="lazy" decoding="async"
        />
      </div>
      <div
        class="absolute top-0 bottom-0 w-1 bg-base-content cursor-grab"
        :style="{ left: `calc(${sliderPosition}% - 1px)` }"
      >
        <Icon name="mdi:circle" class="w-6 h-6 rounded-full text-base-content absolute -left-2.5 top-[calc(50%-10px)]" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  beforeImage: {
    type: String,
    required: true,
  },
  beforeAlt: {
    type: String,
    default: 'Vorher',
  },
  afterAlt: {
    type: String,
    default: 'Nachher',
  },
  afterImage: {
    type: String,
    required: true,
  },
});

function imageSet(url: string) {
  const match = url?.match(/^https:\/\/a\.storyblok\.com\/f\/\d+\/(\d+)x\d+\/[^/?]+\/[^/?]+\.(?:jpe?g|png|webp)$/i)
  if (!match) return undefined
  const max = Math.min(Number(match[1]), 1400)
  if (!max) return undefined
  return [...[480, 700, 1024].filter(w => w < max), max]
    .map(w => url + '/m/' + w + 'x0/filters:format(webp):quality(80) ' + w + 'w')
    .join(', ')
}

const sliderPosition = ref(50);
const isDragging = ref(false);

const handleMove = (event: MouseEvent) => {
  if (!isDragging.value) return;

  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width));
  const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));

  sliderPosition.value = percent;
};

const handleTouchMove = (event: TouchEvent) => {
  if (!isDragging.value) return;

  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const x = Math.max(0, Math.min(event.touches[0].clientX - rect.left, rect.width));
  const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));

  sliderPosition.value = percent;
};

const handleMouseDown = () => {
  isDragging.value = true;
};

const handleTouchStart = () => {
  isDragging.value = true;
};

const handleMouseUp = () => {
  isDragging.value = false;
};
</script>

<style scoped>
/* Add any additional styles if needed */
</style>
