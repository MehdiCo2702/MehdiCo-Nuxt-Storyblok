<template>
  <div class="relative w-full" ref="galleryRef" tabindex="0" @keydown="handleKeyPress" @mousedown="handleDragStart"
    @mousemove="handleDragMove" @mouseup="handleDragEnd" @mouseleave="handleDragEnd" @touchstart="handleDragStart"
    @touchmove="handleDragMove" @touchend="handleDragEnd">
    <!-- Main display area -->
    <div class="relative overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300 shadow-xl">
      <div class="relative aspect-[16/9] w-full">
        <!-- Loading indicator -->
        <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-base-200/50">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>

        <!-- Error state -->
        <div v-if="error" class="absolute inset-0 flex items-center justify-center bg-base-200">
          <div class="text-error text-center">
            <Icon name="mdi:alert-circle" class="text-2xl mb-2" />
            <p>Failed to load image</p>
          </div>
        </div>

        <!-- Main image -->
        <TransitionGroup :name="options?.transition || 'fade'">
          <img
            v-for="(image, idx) in images"
            :key="image.id + '-' + idx + '-' + currentIndex + '-' + images.length"
            :src="image.src"
            :alt="image.alt"
            v-show="currentIndex === idx"
            class="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            @load="handleImageLoad"
            @error="handleImageError"
            :class="{ 'opacity-0': loading }"
          />
        </TransitionGroup>

        <!-- Navigation arrows -->
        <div class="relative h-full z-20">

          <!-- toggle autoplay -->
          <div class="tooltip">
            <button @click="toggleAutoplay" :class="[
              'tooltip-toggle btn btn-accent btn-square m-4',
              $viewport.isLessThan('tablet') ? 'btn-sm' : ''
            ]" aria-label="Tooltip">
              <Icon :name="autoplayInterval ? 'mdi:pause' : 'mdi:play'" :class="[
                'text-white',
                $viewport.isLessThan('tablet') ? 'w-6 h-6' : 'w-8 h-8'
              ]" />
            </button>
            <span class="tooltip-content tooltip-shown:opacity-100 tooltip-shown:visible" role="tooltip">
              <span class="tooltip-body">
                {{ autoplayInterval ? 'Autoplay anhalten' : 'Autoplay wiedergeben' }}
              </span>
            </span>
          </div>

          <button @click="prev"
            class="absolute left-4 top-1/2 -translate-y-1/2 btn btn-circle btn-primary active:focus:scale-100"
            aria-label="Previous image">
            <Icon name="mdi:chevron-left" class="w-8 h-8 text-white" />
          </button>
          <button @click="next"
            class="absolute right-4 top-1/2 -translate-y-1/2 btn btn-circle btn-primary active:focus:scale-100"
            aria-label="Next image">
            <Icon name="mdi:chevron-right" class="w-8 h-8 text-white" />
          </button>
        </div>
      </div>
    </div>

    <!-- Thumbnails -->
    <div class="mt-4 flex gap-2 overflow-x-auto p-2">
      <button v-for="(image, idx) in images" :key="image.id" @click="setCurrentIndex(idx)"
        class="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
        :class="{ 'ring-2 ring-primary': currentIndex === idx }" :aria-label="'View ' + image.alt">
        <NuxtImg :src="image.thumbnail || image.src" :alt="image.alt"
          class="w-full h-full object-cover transition-opacity duration-200"
          :class="{ 'opacity-50': currentIndex !== idx }" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Image {
  id: number | string
  src: string
  alt: string
  thumbnail?: string
}

interface GalleryOptions {
  autoplay?: boolean
  interval?: number
  transition?: 'fade' | 'slide'
}

const props = defineProps<{
  images: Image[]
  options?: GalleryOptions
}>()

const currentIndex = ref(0)
const loading = ref(true)
const error = ref(false)
const galleryRef = ref<HTMLElement | null>(null)
const autoplayInterval = ref<NodeJS.Timeout | null>(null)

// Drag handling
const isDragging = ref(false)
const startX = ref(0)
const dragThreshold = 50

const handleDragStart = (e: MouseEvent | TouchEvent) => {
  isDragging.value = true
  startX.value = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX
}

const handleDragMove = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return

  const currentX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX
  const diff = currentX - startX.value

  if (Math.abs(diff) >= dragThreshold) {
    if (diff > 0) {
      prev()
    } else {
      next()
    }
    isDragging.value = false
  }
}

const handleDragEnd = () => {
  isDragging.value = false
}

// Navigation methods
const next = () => {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

const prev = () => {
  currentIndex.value = currentIndex.value === 0 ? props.images.length - 1 : currentIndex.value - 1
}

const setCurrentIndex = (index: number) => {
  currentIndex.value = index
}

// Image loading handlers
const handleImageLoad = () => {
  loading.value = false
  error.value = false
}

const handleImageError = () => {
  loading.value = false
  error.value = true
}

// Keyboard navigation
const handleKeyPress = (e: KeyboardEvent) => {
  switch (e.key) {
    case 'ArrowLeft':
      prev()
      break
    case 'ArrowRight':
      next()
      break
  }
}

// Autoplay functionality
const startAutoplay = () => {
  if (props.options?.autoplay && props.options.interval) {
    autoplayInterval.value = setInterval(() => {
      next()
    }, props.options.interval)
  }
}

const stopAutoplay = () => {
  if (autoplayInterval.value) {
    clearInterval(autoplayInterval.value)
    autoplayInterval.value = null
  }
}

const toggleAutoplay = () => {
  if (autoplayInterval.value) {
    stopAutoplay()
  } else {
    startAutoplay()
  }
}

// Lifecycle hooks
onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})

// Watch for props changes
watch(() => props.images, () => {
  loading.value = true
  error.value = false
  currentIndex.value = 0
}, { deep: true })

// Watch for currentIndex changes to reset loading/error for each image
watch(currentIndex, () => {
    loading.value = true
    error.value = false
  }
)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease;
}

.slide-enter-from {
  transform: translateX(100%);
}

.slide-leave-to {
  transform: translateX(-100%);
}
</style>