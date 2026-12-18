import { inquiryErrors } from '../utils/contactValidation'

export function useFormHandler() {
  const contactFormStore = useContactFormStore() as ReturnType<typeof useContactFormStore> & { projectPhotos?: string[] };
  const notificationStore = useNotificationStore();
  const { allAccepted } = useConsent();
  const { gtag } = useGtag();
  const errors = computed(() => inquiryErrors(contactFormStore));

  const sendForm = async () => {
    if (notificationStore.isLoading || Object.keys(errors.value).length) return false;
    notificationStore.setCanRetry(false);
    try {
      notificationStore.show('loading', 'Nachricht wird gesendet...');
      notificationStore.setLoading(true);

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...(contactFormStore.projectPhotos?.length ? { photos: contactFormStore.projectPhotos } : {}),
          name: contactFormStore.name,
          email: contactFormStore.email,
          phone: contactFormStore.phone,
          service: contactFormStore.service,
          message: contactFormStore.message,
          subject: contactFormStore.subject || 'Projektanfrage über mehdi-co.com',
          postcode: contactFormStore.postcode,
          timeframe: contactFormStore.timeframe,
        }),
      });

      const delivery = await response.json();
      if (response.ok && delivery?.success === true) {
        notificationStore.show('success', 'Ihre Nachricht wurde erfolgreich gesendet.');
        contactFormStore.projectPhotos = [];
        contactFormStore.resetForm();
        if (allAccepted.value && typeof window !== 'undefined') {
          try {
            const browser = window as Window & { dataLayer?: unknown[] };
            if (document.querySelector('script[src*="/gtm.js?"]')) {
              (browser.dataLayer ??= []).push({ event: 'mehdi_form_success' });
            } else {
              gtag('event', 'generate_lead', { send_to: 'G-MY80RDWG5N' });
            }
          } catch {
            // Analytics must never make a successful submission look unsuccessful.
          }
        }
        return true;
      } else {
        notificationStore.show('error', 'Versand fehlgeschlagen. Bitte versuchen Sie es erneut.');
        notificationStore.setCanRetry(true);
      }
    } catch (error) {
      console.error('Error:', error);
      notificationStore.show('error', 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.');
      notificationStore.setCanRetry(true);
    } finally {
      notificationStore.setLoading(false);
    }
    return false;
  };
  return { sendForm, errors };
}
