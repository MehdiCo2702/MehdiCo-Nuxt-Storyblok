<template>

  <div :class="[
    'aspect-[16/4] mx-auto mb-8 p-4 flex flex-col',
    { 'w-3/4': $viewport.isGreaterOrEquals('desktopMedium') }
  ]">

    <!-- horizontal line seperator -->
    <div class="flex items-center justify-center mb-8 sm:mb-12 md:mb-16">
      <div class="w-1/4 h-0.5 bg-base-300"></div>
      <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-1 mx-6">{{ contactProp.title }}</h2>
      <div class="w-1/4 h-0.5 bg-base-300"></div>
    </div>


    <div class="flex flex-col-reverse lg:flex-row gap-8">
      <!-- contact form -->
      <div class="flex-1 sm:flex-[3] p-4">
        <GuiContactForm />
      </div>

      <!-- whatsapp and email contact info -->
      <div class="flex-1 sm:flex-[1] p-4">
        <div class="flex flex-col gap-4 p-4">
          <div class="flex items-center gap-4">
            <div
              class="rounded-r-full rounded-t-full badge-soft flex items-center justify-center min-w-12 min-h-12 max-w-12 max-h-12 sm:min-w-16 sm:min-h-16 sm:max-w-16 sm:max-h-16 border-r-2 border-base-300">
              <Icon name="mdi:whatsapp" class="text-green-500 w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <a :href=whatsappNumberLink class="text-base sm:text-lg font-bold text-base-content">
              {{ whatsappNumberWithPrefix }}
            </a>
          </div>
          <div class="flex items-center gap-4">
            <div
              class="rounded-r-full rounded-t-full badge-soft flex items-center justify-center min-w-12 min-h-12 max-w-12 max-h-12 sm:min-w-16 sm:min-h-16 sm:max-w-16 sm:max-h-16 border-r-2 border-base-300">
              <Icon name="mdi:email" class="text-blue-500 w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <a :href="'mailto:' + contactProp.contact_email" class="text-base sm:text-lg font-bold text-base-content">
              {{ contactProp.contact_email }}
            </a>
          </div>
        </div>
      </div>
    </div>


  </div>

</template>

<script setup lang="ts">
import { onMounted } from 'vue';

const props = defineProps<{
  contactProp: any
}>();

const whatsappNumber = props.contactProp.whatsapp_number;
const whatsappNumberLink = `https://wa.me/49${whatsappNumber.slice(1)}`;
const whatsappNumberWithPrefix = `+49${whatsappNumber.slice(1)}`;
</script>
