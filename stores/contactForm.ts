import { defineStore } from 'pinia';

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  service: string;
  subject: string;
  postcode: string;
  timeframe: string;
  availableServices: string[];
  nameError: boolean;
  emailError: boolean;
  phoneError: boolean;
  messageError: boolean;
  isFormValid: boolean;
}

const nameRegex = /^[\p{L}\p{M}]+(?:[ ’'-][\p{L}\p{M}]+)*$/u;
const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,63}$/i;
const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,20}$/;
const messageRegex = /\S/;

export const useContactFormStore = defineStore({
  id: 'contactFormStore',
  state: (): ContactFormState => ({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: '',
    subject: '',
    postcode: '',
    timeframe: '',
    availableServices: [],
    nameError: false,
    emailError: false,
    phoneError: false,
    messageError: false,
    isFormValid: false,
  }),
  getters: {
    getFormValidity(state): boolean {
      return state.isFormValid;
    },
    getNameError(state): boolean {
      return state.nameError;
    },
    getEmailError(state): boolean {
      return state.emailError;
    },
    getPhoneError(state): boolean {
      return state.phoneError;
    },
    getMessageError(state): boolean {
      return state.messageError;
    },
    getAvailableServices(state): string[] {
      return state.availableServices;
    }
  },
  actions: {
    validateName(): true | string {
      if (typeof this.name !== 'string' || !this.name) {
        this.nameError = true;
        return 'Vollständiger Name ist erforderlich';
      }
      if (!nameRegex.test(this.name)) {
        this.nameError = true;
        return 'Bitte geben Sie einen gültigen Namen ein';
      }
      this.nameError = false;
      return true;
    },
    validateEmail(): true | string {
      if (typeof this.email !== 'string' || !this.email) {
        this.emailError = true;
        return 'E-Mail ist erforderlich';
      }
      if (!emailRegex.test(this.email)) {
        this.emailError = true;
        return 'Bitte geben Sie eine gültige E-Mail-Adresse ein';
      }
      this.emailError = false;
      return true;
    },
    validatePhone(): true | string {
      if (typeof this.phone !== 'string' || !this.phone) {
        this.phoneError = true;
        return 'Telefonnummer ist erforderlich';
      }
      if (!phoneRegex.test(this.phone)) {
        this.phoneError = true;
        return 'Bitte geben Sie eine gültige Telefonnummer ein';
      }
      this.phoneError = false;
      return true;
    },
    validateMessage(): true | string {
      const messageWithoutWhitespace = this.message.replace(/\s+/g, '');
      if (typeof this.message !== 'string' || !this.message) {
        this.messageError = true;
        return 'Nachricht ist erforderlich';
      }
      if (messageWithoutWhitespace.length < 16 || !messageRegex.test(this.message)) {
        this.messageError = true;
        return 'Die Nachricht sollte mindestens 16 Zeichen lang sein und nicht nur aus Leerzeichen bestehen';
      }
      this.messageError = false;
      return true;
    },
    validateSubject(): true | string {
      if (typeof this.subject !== 'string' || !this.subject) {
        return 'Betreff ist erforderlich';
      }
      return true;
    },
    updateName(name: string) {
      this.name = name;
    },
    updateEmail(email: string) {
      this.email = email;
    },
    updatePhone(phone: string) {
      this.phone = phone;
    },
    updateMessage(message: string) {
      this.message = message;
    },
    updateSubject(subject: string) {
      this.subject = subject;
    },
    updateService(service: string) {
      this.service = service;
    },
    updateAvailableServices(services: string[]) {
      this.availableServices = ['Beratung', ...services];
    },
    resetForm() {
      this.name = '';
      this.email = '';
      this.phone = '';
      this.message = '';
      this.service = '';
      this.subject = '';
      this.postcode = '';
      this.timeframe = '';
      this.nameError = false;
      this.emailError = false;
      this.phoneError = false;
      this.messageError = false;
      this.isFormValid = false;
    },
    checkFormValidity() {
      this.isFormValid = !this.nameError && !this.emailError && !this.phoneError && !this.messageError;
    },
    // async sendForm(notificationStore: any, validate: any, nameTouched: any, emailTouched: any, messageTouched: any) {
    //   const result = await validate();
    //   if (result.valid) {
    //     try {
    //       notificationStore.show('loading', 'Nachricht wird gesendet...');
    //       notificationStore.setLoading(true);
    
    //       const response = await fetch('/api/contact', {
    //         method: 'POST',
    //         headers: {
    //           'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify({
    //           name: this.name,
    //           email: this.email,
    //           service: this.service,
    //           message: this.message,
    //         }),
    //       });
    
    //       if (response.ok) {
    //         notificationStore.show('success', 'Ihre Nachricht wurde erfolgreich gesendet.');
    //         this.resetForm();
    //         emailTouched.value = false;
    //         nameTouched.value = false;
    //         messageTouched.value = false;
    //       } else {
    //         const errorData = await response.json();
    //         notificationStore.show('error', errorData.message || 'Ein Fehler ist aufgetreten.');
    //         notificationStore.setCanRetry(true);
    //       }
    //     } catch (error) {
    //       console.error('Error:', error);
    //       notificationStore.show('error', 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.');
    //       notificationStore.setCanRetry(true);
    //     } finally {
    //       notificationStore.setLoading(false);
    //     }
    //   } else {
    //     notificationStore.show('validation', 'Bitte füllen Sie alle Felder korrekt aus.');
    //   }
    // }
  },
});