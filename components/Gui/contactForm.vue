<template>
  <div class="w-full flex flex-col items-center justify-center">

    <!-- <GuiNotificationCard :onClose="handleNotificationClose" :onRetry="handleRetry" /> -->
    
    <div :class="[
      'mt-4 flex flex-col gap-4',
      $viewport.isGreaterOrEquals('desktop') ? 'w-[80%]' : 'w-full'
    ]">
      <div class="grid grid-cols-2 gap-4 max-h-28" v-auto-animate>
        <div v-auto-animate>
          <input :class="[
            'input w-full bg-base-100 shadow-lg p-6 text-base-content text-sm',
            { 'ring-1 ring-error': errors.name && nameTouched },
            { 'ring-1 ring-success': !errors.name && name !== '' && nameTouched },
            { 'ring-1 ring-base-300': !nameTouched },
          ]" v-model="nameValue" v-bind="nameAttrs" placeholder="Vollständiger Name" type="text" @input="updateName"
            @focus="nameTouched = true" autocomplete="name" />
          <span v-if="errors.name && nameTouched" class="text-error text-sm">{{ errors.name }}</span>
        </div>
        <div v-auto-animate>
          <input :class="[
            'input w-full bg-base-100 ring-1 shadow-lg p-6 text-base-content text-sm',
            { 'ring-1 ring-error': errors.email && emailTouched },
            { 'ring-1 ring-success': !errors.email && email !== '' && emailTouched },
            { 'ring-1 ring-base-300': !emailTouched },
          ]" v-model="emailValue" v-bind="emailAttrs" placeholder="E-Mail" type="email" @input="updateEmail"
            @focus="emailTouched = true" autocomplete="email" />
          <span v-if="errors.email && emailTouched" class="text-error text-sm">{{ errors.email }}</span>
        </div>
      </div>

      <div v-auto-animate>
        <input :class="[
          'input w-full bg-base-100 ring-1 shadow-lg p-6 text-base-content text-sm',
          { 'ring-1 ring-error': errors.phone && phoneTouched },
          { 'ring-1 ring-success': !errors.phone && phone !== '' && phoneTouched },
          { 'ring-1 ring-base-300': !phoneTouched },
        ]" v-model="phoneValue" v-bind="phoneAttrs" placeholder="Telefonnummer" type="tel" @input="updatePhone"
          @focus="phoneTouched = true" autocomplete="tel" />
        <span v-if="errors.phone && phoneTouched" class="text-error text-sm">{{ errors.phone }}</span>
      </div>

      <!-- add service selection button which is optional -->
      <div v-auto-animate>
        <select v-model="serviceValue" :class="[
          'select select-sm w-full bg-base-100 ring-1 shadow-lg text-base-content h-[54px] px-6',
          { 'ring-1 ring-success': serviceValue !== '' },
          { 'ring-1 ring-base-300': serviceValue === '' },
        ]">
          <option value="" class="py-2">Service auswählen (optional)</option>
          <option v-for="service in contactFormStore.availableServices" :key="service" :value="service" class="py-2">{{
            service }}</option>
        </select>
      </div>

      <div v-auto-animate>
        <input :class="[
          'input w-full bg-base-100 ring-1 shadow-lg p-6 text-base-content text-sm',
          { 'ring-1 ring-error': errors.subject && subjectTouched },
          { 'ring-1 ring-success': !errors.subject && subject !== '' && subjectTouched },
          { 'ring-1 ring-base-300': !subjectTouched },
        ]" v-model="subjectValue" v-bind="subjectAttrs" placeholder="Betreff" type="text" @input="updateSubject"
          @focus="subjectTouched = true" autocomplete="off" />
        <span v-if="errors.subject && subjectTouched" class="text-error text-sm">{{ errors.subject }}</span>
      </div>

      <div v-auto-animate>
        <textarea :class="[
          'textarea w-full h-64 bg-base-100 shadow-lg p-6 max-h-[350px] bg-transparent text-base-content text-sm',
          { 'ring-1 ring-error': errors.message && messageTouched },
          { 'ring-1 ring-success': !errors.message && message !== '' && messageTouched },
          { 'ring-1 ring-base-300': !messageTouched },
        ]" v-model="messageValue" v-bind="messageAttrs" placeholder="Nachricht" rows="4" @input="updateMessage"
          @focus="messageTouched = true" autocomplete="off"></textarea>
        <span v-if="errors.message && messageTouched" class="text-error text-sm">{{ errors.message }}</span>
      </div>
      <div class="flex justify-end mt-4" v-auto-animate>
        <button :class="[
          'flex items-center font-bold rounded-lg transition-all duration-300 tooltip',
          { 'btn btn-primary': isFormValid },
          { 'disBtn border-2 border-[#9ca3af] text-black': !isFormValid },
        ]" :data-tip="!isFormValid ? 'Bitte füllen Sie alle Felder korrekt aus' : 'Senden'" type="submit"
          :disabled="!isFormValid" @click="sendForm()">
          <Icon name="fa:send" class="w-4 h-4 mr-2" />
          Senden
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const contactFormStore = useContactFormStore();
const $viewport = useViewport();

// Use the form handler composable
const {
  emailTouched,
  nameTouched,
  phoneTouched,
  messageTouched,
  subjectTouched,
  errors,
  emailAttrs,
  nameAttrs,
  phoneAttrs,
  messageAttrs,
  subjectAttrs,
  isFormValid,
  nameValidity,
  emailValidity,
  phoneValidity,
  messageValidity,
  subjectValidity,
  sendForm,
  validateField
} = useFormHandler();

// Bind form inputs to store state
const email = computed(() => contactFormStore.email);
const name = computed(() => contactFormStore.name);
const phone = computed(() => contactFormStore.phone);
const message = computed(() => contactFormStore.message);
const subject = computed(() => contactFormStore.subject);
const serviceValue = computed({
  get: () => contactFormStore.service,
  set: (value: string) => contactFormStore.updateService(value),
});

// Create writable refs for v-model bindings
const emailValue = computed({
  get: () => contactFormStore.email,
  set: (value: string) => contactFormStore.updateEmail(value),
});

const phoneValue = computed({
  get: () => contactFormStore.phone,
  set: (value: string) => contactFormStore.updatePhone(value),
});

const nameValue = computed({
  get: () => contactFormStore.name,
  set: (value: string) => contactFormStore.updateName(value),
});

const messageValue = computed({
  get: () => contactFormStore.message,
  set: (value: string) => contactFormStore.updateMessage(value),
});

const subjectValue = computed({ // Add this line
  get: () => contactFormStore.subject,
  set: (value: string) => contactFormStore.updateSubject(value),
});

// Update store state with form input values
const updateEmail = (event: Event) => {
  contactFormStore.updateEmail((event.target as HTMLInputElement).value);
  validateField('email').then((result) => {
    emailValidity.value = result.valid;
    contactFormStore.checkFormValidity();
  });
};

const updatePhone = (event: Event) => {
  contactFormStore.updatePhone((event.target as HTMLInputElement).value);
  validateField('phone').then((result) => {
    phoneValidity.value = result.valid;
    contactFormStore.checkFormValidity();
  });
};

const updateName = (event: Event) => {
  contactFormStore.updateName((event.target as HTMLInputElement).value);
  validateField('name').then((result) => {
    nameValidity.value = result.valid;
    contactFormStore.checkFormValidity();
  });
};

const updateMessage = (event: Event) => {
  contactFormStore.updateMessage((event.target as HTMLTextAreaElement).value);
  validateField('message').then((result) => {
    messageValidity.value = result.valid;
    contactFormStore.checkFormValidity();
  });
};

const updateSubject = (event: Event) => { // Add this function
  contactFormStore.updateSubject((event.target as HTMLInputElement).value);
  validateField('subject').then((result) => {
    subjectValidity.value = result.valid;
    contactFormStore.checkFormValidity();
  });
};

// Watch changes to form validity
watch(
  [nameValidity, emailValidity, phoneValidity, messageValidity, subjectValidity],
  ([newNameValidity, newEmailValidity, newPhoneValidity, newMessageValidity]) => {
    isFormValid.value =
      newNameValidity && newEmailValidity && newPhoneValidity && newMessageValidity;
  }
);
</script>

<style scoped lang="scss">
.input:focus,
.input:focus-within {
  outline-color: transparent;
}

.textarea:focus {
  outline-color: transparent;
}

.yellowBorder {
  border-color: #f2d06b;
}

/* Add tooltip styles */
.tooltip {
  position: relative;
}

.tooltip:before {
  content: attr(data-tip);
  position: absolute;
  bottom: 100%;
  right: 0;
  background: #232325;
  color: #f8f8f2;
  padding: 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  margin-bottom: 0.5rem;
}

.tooltip:hover:before {
  opacity: 1;
  visibility: visible;
}

.disBtn {
  display: inline-flex;
  height: 2.375rem
    /* 38px */
  ;
  min-height: 2.375rem
    /* 38px */
  ;
  flex-shrink: 0;
  cursor: not-allowed;
  user-select: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  padding-left: 1rem
    /* 16px */
  ;
  padding-right: 1rem
    /* 16px */
  ;
  font-size: 1rem
    /* 16px */
  ;
  line-height: 1.375rem
    /* 22px */
  ;
  font-weight: 500;
  font-weight: 500;
  gap: 0.5rem
    /* 8px */
  ;
  transition-duration: 200ms;
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
  transition-property: color, background-color, border-color, opacity, box-shadow, transform;
  --tw-shadow: 0 2px 4px 0 var(--fallback-bs, oklch(var(--bs)/0.26));
  --tw-shadow-colored: 0 2px 4px 0 var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
  background-color: #9ca3af;
  --tw-bg-opacity: 1;
  --tw-border-opacity: 1;

  &:hover {
    background-color: #9ca3af;
    --tw-bg-opacity: 1;
    --tw-border-opacity: 1;
  }
}
</style>