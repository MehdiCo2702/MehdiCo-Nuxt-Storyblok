<!-- filepath: /d:/WebDev/Fadel Khadija E-Commerce/MehdiCo Nuxt Storyblok/pages/EmailPreview.vue -->
<template>
  <div v-html="emailContent" class="email-preview"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { generateEmailTemplate } from '~/utils/emailTemplate';

// Development-only preview of the contact email template
if (!import.meta.dev) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true });
}

const emailData = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+49 123 456789',
  service: 'Web Development',
  message: `Dear Ms. Johnson, 

I am interested in your web development services.
  `,
  subject: 'Web Development Inquiry'
};

const emailContent = ref(generateEmailTemplate(emailData));
</script>

<style scoped>
</style>