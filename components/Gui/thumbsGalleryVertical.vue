<template>
  <div class="container mx-auto p-4 h-full">
    <div id="horizontal-thumbnails" data-carousel='{ "loadingClasses": "opacity-0" }' class="relative w-full h-full">
      <div class="carousel h-full">
        <div class="carousel-body h-3/4 opacity-0">
          <!-- Slide 1 -->
          <div class="carousel-slide">
            <div class="flex size-full justify-center">
              <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-21.png"
                class="size-full object-cover" alt="mountain" />
            </div>
          </div>
          <!-- Slide 2 -->
          <div class="carousel-slide">
            <div class="flex size-full justify-center">
              <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-14.png"
                class="size-full object-cover" alt="sand" />
            </div>
          </div>
          <!-- Slide 3 -->
          <div class="carousel-slide">
            <div class="flex size-full justify-center">
              <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-7.png"
                class="size-full object-cover" alt="cloud" />
            </div>
          </div>
        </div>
        <div
          class="carousel-pagination bg-base-100 absolute bottom-0 end-0 start-0 z-[1] h-1/4 gap-2 flex justify-center overflow-x-auto pt-2">
          <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-21.png"
            class="carousel-pagination-item carousel-active:opacity-100 grow object-cover opacity-30 cursor-pointer" alt="mountain" />
          <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-14.png"
            class="carousel-pagination-item carousel-active:opacity-100 grow object-cover opacity-30 cursor-pointer" alt="sand" />
          <img src="https://cdn.flyonui.com/fy-assets/components/carousel/image-7.png"
            class="carousel-pagination-item carousel-active:opacity-100 grow object-cover opacity-30 cursor-pointer" alt="cloud" />
        </div>
        <!-- Previous Slide -->
        <button type="button" class="carousel-prev">
          <span class="mb-15" aria-hidden="true">
            <span class="size-9.5 bg-base-100 flex items-center justify-center rounded-full shadow">
              <span class="icon-[tabler--chevron-left] size-5 cursor-pointer rtl:rotate-180"></span>
            </span>
          </span>
          <span class="sr-only">Previous</span>
        </button>
        <!-- Next Slide -->
        <button type="button" class="carousel-next">
          <span class="sr-only">Next</span>
          <span class="mb-15" aria-hidden="true">
            <span class="size-9.5 bg-base-100 flex items-center justify-center rounded-full shadow">
              <span class="icon-[tabler--chevron-right] size-5 cursor-pointer rtl:rotate-180"></span>
            </span>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style></style>