<template>
  <div class="relative w-full focus:outline-none" ref="galleryRef" tabindex="0"
    @keydown="handleKeyPress">
    <!-- Main display area -->
    <div class="relative overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300 shadow-xl">
      <div class="relative aspect-[16/9] w-full">
        <!-- Loading indicator -->
        <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center bg-base-200/70 z-20">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>
        <!-- Error state -->
        <div v-if="hasError" class="absolute inset-0 flex items-center justify-center bg-base-200 z-20">
          <div class="text-error text-center">
            <Icon name="mdi:alert-circle" class="text-2xl mb-2" />
            <p>Failed to load image</p>
          </div>
        </div>
        <!-- Main image with transition -->
        <transition :name="transitionName" @mousedown="handleDragStart" @mousemove="handleDragMove" @mouseup="handleDragEnd" @mouseleave="handleDragEnd"
          @touchstart="handleDragStart" @touchmove="handleDragMove" @touchend="handleDragEnd" @before-enter="isTransitioning = true" @after-enter="isTransitioning = false">
          <NuxtImg
            v-if="activeImage" loading="lazy" decoding="async"
            :key="activeImage.src + '-' + currentIndex"
            :src="activeImage.src"
            :alt="activeImage.alt || ''"
            class="w-full h-full object-cover absolute inset-0"
            draggable="false"
            @load="() => handleImageLoad(currentIndex)"
            @error="() => handleImageError(currentIndex)"
            :class="[
              { 'opacity-0': isLoading },
              { 'cursor-grab': !isDragging && !isSingleImage },
              { 'cursor-grabbing': isDragging && !isSingleImage }
            ]"
          />
        </transition>
        <!-- Controls overlay -->
        <div v-if="!isSingleImage" class="absolute inset-0 z-10 flex items-center justify-between pointer-events-none">
          <!-- Autoplay toggle button -->
          <div class="absolute top-4 left-4 pointer-events-auto">
            <div class="tooltip">
              <button @click="toggleAutoplay"
                :class="['tooltip-toggle btn btn-primary btn-square', $viewport?.isLessThan?.('tablet') ? 'btn-sm' : '']"
                aria-label="Tooltip">
                <Icon :name="autoplayActive ? 'mdi:pause' : 'mdi:play'" :class="[
                  'text-white',
                  $viewport?.isLessThan?.('tablet') ? 'w-6 h-6' : 'w-8 h-8'
                ]" />
              </button>
              <span class="tooltip-content tooltip-shown:opacity-100 tooltip-shown:visible" role="tooltip">
                <span class="tooltip-body">
                  {{ autoplayActive ? 'Autoplay anhalten' : 'Autoplay wiedergeben' }}
                </span>
              </span>
            </div>
          </div>
          <!-- Navigation arrows -->
          <button @click="next"
            class="pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2 justify-center btn btn-circle btn-primary active:focus:scale-100"
            aria-label="Next image">
            <Icon name="mdi:chevron-right" class="w-8 h-8 text-white" />
          </button>
          <button @click="prev"
            class="pointer-events-auto absolute left-4 top-1/2 -translate-y-1/2 btn btn-circle btn-primary active:focus:scale-100"
            aria-label="Previous image">
            <Icon name="mdi:chevron-left" class="w-8 h-8 text-white" />
          </button>
        </div>
      </div>
    </div>
    <!-- Thumbnails -->
    <div class="mt-4 flex gap-2 overflow-x-auto p-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
      <button v-for="(image, idx) in images" :key="image.id" @click="setCurrentIndex(idx)"
        class="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden focus:outline-none transition duration-200"
        :class="currentIndex === idx ? 'ring-2 ring-blue-500' : 'opacity-70 hover:opacity-100'"
        :aria-label="`View ${image.alt || 'image ' + (idx + 1)}`"
        :aria-current="currentIndex === idx">
        <NuxtImg loading="lazy" decoding="async" :src="image.thumbnail || image.src" :alt="image.alt || ''"
          draggable="false"
          class="w-full h-full object-cover transition-opacity duration-200"
          :class="{ 'opacity-50': currentIndex !== idx }" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GalleryImage, GalleryOptions } from '~/types/gallery'

const props = defineProps<{
  images: GalleryImage[];
  options?: GalleryOptions;
}>()

// Merge user options with defaults
const mergedOptions = computed<Required<GalleryOptions>>(() => ({
  initialIndex: 0,
  autoplay: false,
  interval: 5000,
  transition: 'fade',
  ...props.options
}))

function galleryUrl(src: string, width: number) {
  if (!/^https:\/\/a\.storyblok\.com\/f\/313619\/[^?#]+\.(?:jpe?g|png|webp)$/i.test(src) || src.includes('/m/')) return src
  return src + '/m/' + width + 'x0/filters:quality(78):format(webp)'
}

const images = computed(() => props.images.map(image => ({
  ...image,
  src: galleryUrl(image.src, 1200),
  thumbnail: galleryUrl(image.thumbnail || image.src, 192),
})))
const isSingleImage = computed(() => images.value.length === 1)
const currentIndex = ref(mergedOptions.value.initialIndex)
const imageLoadStatus = ref<Record<number, boolean>>({})
const imageErrorStatus = ref<Record<number, boolean>>({})
const galleryRef = ref<HTMLElement | null>(null)
const autoplayActive = ref(!!mergedOptions.value.autoplay)
const autoplayTimer = ref<NodeJS.Timeout | null>(null)
const activeImage = computed(() => images.value[currentIndex.value])
const slideDirection = ref<'left' | 'right'>('left')
const isTransitioning = ref(false)

// Drag/touch logic
const isDragging = ref(false)
const startX = ref(0)
const dragThreshold = 50

const handleDragStart = (e: MouseEvent | TouchEvent) => {
  if (isSingleImage.value) return
  isDragging.value = true
  startX.value = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX
}

const handleDragMove = (e: MouseEvent | TouchEvent) => {
  if (isSingleImage.value) return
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

// Computed properties for loading and error states
const isLoading = computed(() => {
  return !imageLoadStatus.value[currentIndex.value]
})

const hasError = computed(() => {
  return !!imageErrorStatus.value[currentIndex.value]
})

// Pre-load initial image
let observer: IntersectionObserver | undefined
const inView = ref(false)
onMounted(() => {
  if (!galleryRef.value) return
  observer = new IntersectionObserver(([entry]) => {
    inView.value = entry.isIntersecting
    if (inView.value && autoplayActive.value && !isSingleImage.value) startAutoplay()
    else if (!inView.value && autoplayTimer.value) clearInterval(autoplayTimer.value)
  }, { rootMargin: '220px' })
  observer.observe(galleryRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
  pauseAutoplay()
})

// Navigation methods
const next = () => {
  if (isTransitioning.value) return
  pauseAutoplay()
  slideDirection.value = 'left'
  currentIndex.value = (currentIndex.value + 1) % images.value.length
  resetAutoplayIfActive()
}

const prev = () => {
  if (isTransitioning.value) return
  pauseAutoplay()
  slideDirection.value = 'right'
  currentIndex.value = (currentIndex.value - 1 + images.value.length) % images.value.length
  resetAutoplayIfActive()
}

const setCurrentIndex = (index: number) => {
  if (isTransitioning.value) return
  pauseAutoplay()
  slideDirection.value = index > currentIndex.value ? 'left' : 'right'
  currentIndex.value = index
  resetAutoplayIfActive()
}

const transitionName = computed(() => {
  if (mergedOptions.value.transition === 'slide') {
    return slideDirection.value === 'left' ? 'slide-left' : 'slide-right'
  }
  return mergedOptions.value.transition
})

// Image handling
const handleImageLoad = (idx: number) => {
  imageLoadStatus.value = { ...imageLoadStatus.value, [idx]: true }
  imageErrorStatus.value = { ...imageErrorStatus.value, [idx]: false }
}

const handleImageError = (idx: number) => {
  imageLoadStatus.value = { ...imageLoadStatus.value, [idx]: true } // Mark as loaded to remove loading spinner
  imageErrorStatus.value = { ...imageErrorStatus.value, [idx]: true }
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
    case ' ': // Space
      toggleAutoplay()
      e.preventDefault()
      break
  }
}

// Autoplay functionality
const startAutoplay = () => {
  if (autoplayTimer.value) clearInterval(autoplayTimer.value)
  autoplayTimer.value = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.value.length
  }, mergedOptions.value.interval)
  autoplayActive.value = true
}

const pauseAutoplay = () => {
  if (autoplayTimer.value) {
    clearInterval(autoplayTimer.value)
    autoplayTimer.value = null
  }
}

const resetAutoplayIfActive = () => {
  if (autoplayActive.value) {
    startAutoplay()
  }
}

const toggleAutoplay = () => {
  if (autoplayActive.value) {
    pauseAutoplay()
    autoplayActive.value = false
  } else {
    startAutoplay()
    autoplayActive.value = true
  }
}

// Watch for options changes
watch(() => props.options, (newOptions) => {
  // If options change, update autoplay and interval
  if (newOptions?.autoplay) {
    autoplayActive.value = true
    startAutoplay()
  } else {
    autoplayActive.value = false
    pauseAutoplay()
  }
  if (typeof newOptions?.initialIndex === 'number') {
    currentIndex.value = newOptions.initialIndex
  }
}, { deep: true })

// Watch for images changes
watch(images, () => {
  imageLoadStatus.value = {}
  imageErrorStatus.value = {}
  if (currentIndex.value >= images.value.length) {
    currentIndex.value = 0
  }

}, { deep: true })

// Watch for interval changes
watch(() => mergedOptions.value.interval, () => {
  if (autoplayActive.value) {
    resetAutoplayIfActive()
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
  position: absolute;
  width: 100%;
  height: 100%;
}
.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0;
}
.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
  position: absolute;
  width: 100%;
  height: 100%;
}
.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
/* Hide scrollbar for webkit browsers */
::-webkit-scrollbar {
  height: 4px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>