<script setup lang="ts">
const props = defineProps<{
  title?: string
  description?: string
  image?: string
  serviceType?: string
  phone?: string
  email?: string
}>()

// Provide fallback for title if not passed
const displayTitle = props.title || 'MehdiCo'
const displayPhone = props.phone || '+49 172 667 8684'
const displayEmail = props.email || 'info@mehdi-co.com'
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: space-between; background-color: white; padding: 64px; color: black;">
    <!-- Header with Logo/Brand -->
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <!-- MehdiCo Branding -->
        <div style="width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;">
          <svg viewBox="0 0 187 166.3" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 90%;">
            <path d="M113.5,69.8a8.7,8.7,0,0,0-12.3,0L95,75.9A17.4,17.4,0,0,1,70.4,51.3l49-49a56.5,56.5,0,0,1,55.5,91.9l-18.4,18.6ZM18.1,17.4A56.6,56.6,0,0,1,87.8,9.3L58.1,39a34.8,34.8,0,0,0,48,50.4l1.2-1.2,36.9,36.9-36.9,37a17.4,17.4,0,0,1-24.6,0L18.1,97.4a56.6,56.6,0,0,1,0-80" transform="translate(-1.5 -0.8)" style="fill: #06b6d4;" />
          </svg>
        </div>
        <div>
          <div style="font-size: 30px; font-weight: 700;">MehdiCo</div>
          <div style="font-size: 18px; opacity: 0.6;">Ihr Umzugs- & Handwerkspartner</div>
        </div>
      </div>
      
      <!-- Service Badge (if provided) -->
      <div v-if="serviceType" style="background-color: #f0f0f0; padding: 12px 24px; border-radius: 9999px;">
        <span style="font-size: 20px; font-weight: 600;">{{ serviceType }}</span>
      </div>
    </div>

    <!-- Main Content -->
    <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
      <h1 style="font-size: 72px; font-weight: 800; margin-bottom: 24px; line-height: 1.1;">
        {{ displayTitle }}
      </h1>
      <p v-if="description" style="font-size: 30px; opacity: 0.7; max-width: 900px; margin-bottom: 32px;">
        {{ description }}
      </p>
      <div style="display: flex; flex-direction: column; gap: 16px; font-size: 28px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <span>📞</span>
          <span>{{ displayPhone }}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <span>✉️</span>
          <span>{{ displayEmail }}</span>
        </div>
      </div>
    </div>

    <!-- Footer with Location -->
    <div style="display: flex; align-items: center; justify-content: space-between; font-size: 20px; opacity: 0.7;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span>📍</span>
        <span>Berlin & Brandenburg</span>
      </div>
      <div style="display: flex; align-items: center; gap: 12px;">
        <span>📞</span>
        <span>Jetzt beraten lassen</span>
      </div>
    </div>
  </div>
</template>
