import { ref } from 'vue';
import { useForm, defineRule } from 'vee-validate';
import type { ContactFormState } from '~/stores/contactForm';
import { useContactFormStore } from '~/stores/contactForm';
import { useNotificationStore } from '~/stores/notification';

export function useFormHandler() {
  const contactFormStore = useContactFormStore();
  const notificationStore = useNotificationStore();
  
  // Define validation rules
  defineRule('validateEmail', (value: string) => {
    const state: ContactFormState = { ...contactFormStore.$state, email: value };
    return contactFormStore.validateEmail.call(state);
  });

  defineRule('validatePhone', (value: string) => {
    const state: ContactFormState = { ...contactFormStore.$state, phone: value };
    return contactFormStore.validatePhone.call(state);
  });

  defineRule('validateName', (value: string) => {
    const state: ContactFormState = {
      ...contactFormStore.$state,
      name: value,
    };
    return contactFormStore.validateName.call(state);
  });

  defineRule('validateMessage', (value: string) => {
    const state: ContactFormState = {
      ...contactFormStore.$state,
      message: value,
    };
    return contactFormStore.validateMessage.call(state);
  });

  defineRule('validateSubject', (value: string) => { // Add this rule
    const state: ContactFormState = {
      ...contactFormStore.$state,
      subject: value,
    };
    return contactFormStore.validateSubject.call(state);
  });
  
  // Form touched states
  const emailTouched = ref(false);
  const nameTouched = ref(false);
  const phoneTouched = ref(false);
  const messageTouched = ref(false);
  const subjectTouched = ref(false);

  // Form Validity states
  const isFormValid = ref(false);
  const nameValidity = ref(false);
  const emailValidity = ref(false);
  const phoneValidity = ref(false);
  const messageValidity = ref(false);
  const subjectValidity = ref(false);

  // Setup vee-validate
  const { validate, errors, defineField, validateField } = useForm({
    validationSchema: {
      email: 'validateEmail',
      name: 'validateName',
      phone: 'validatePhone',
      message: 'validateMessage',
      subject: 'validateSubject',
    },
  });

  const emailAttrs = defineField('email')[1];
  const nameAttrs = defineField('name')[1];
  const phoneAttrs = defineField('phone')[1];
  const messageAttrs = defineField('message')[1];
  const subjectAttrs = defineField('subject')[1];

  // Form submission handler
  const sendForm = async () => {
    const result = await validate();
    if (result.valid) {
      try {
        notificationStore.show('loading', 'Nachricht wird gesendet...');
        notificationStore.setLoading(true);

        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: contactFormStore.name,
            email: contactFormStore.email,
            phone: contactFormStore.phone,
            service: contactFormStore.service,
            message: contactFormStore.message,
            subject: contactFormStore.subject,
          }),
        });

        if (response.ok) {
          notificationStore.show('success', 'Ihre Nachricht wurde erfolgreich gesendet.');
          contactFormStore.resetForm();
          resetTouchedStates();
        } else {
          const errorData = await response.json();
          notificationStore.show('error', errorData.message || 'Ein Fehler ist aufgetreten.');
          notificationStore.setCanRetry(true);
        }
      } catch (error) {
        console.error('Error:', error);
        notificationStore.show('error', 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.');
        notificationStore.setCanRetry(true);
      } finally {
        notificationStore.setLoading(false);
        isFormValid.value = false;
      }
    } else {
      notificationStore.show('validation', 'Bitte füllen Sie alle Felder korrekt aus.');
    }
  };

  // Reset touched states
  const resetTouchedStates = () => {
    emailTouched.value = false;
    nameTouched.value = false;
    phoneTouched.value = false;
    messageTouched.value = false;
    subjectTouched.value = false;
  };

  return {
    // Form states
    emailTouched,
    nameTouched,
    phoneTouched,
    messageTouched,
    subjectTouched,
    errors,
    isFormValid,
    nameValidity,
    emailValidity,
    phoneValidity,
    messageValidity,
    subjectValidity,
    
    // Form attributes
    emailAttrs,
    nameAttrs,
    phoneAttrs,
    messageAttrs,
    subjectAttrs,
    
    // Methods
    validate,
    validateField,
    sendForm,
    resetTouchedStates,
  };
}