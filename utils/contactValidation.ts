export interface Inquiry {
  name: string
  email: string
  phone: string
  message: string
  service: string
  subject: string
  postcode?: string
  timeframe?: string
}

export function inquiryErrors(form: Inquiry) {
  const errors: Partial<Record<keyof Inquiry, string>> = {}
  if (!form.name.trim() || form.name.length > 120 || !/\p{L}/u.test(form.name))
    errors.name = 'Bitte geben Sie Ihren Namen ein.'
  if (!form.email.trim() && !form.phone.trim())
    errors.phone = 'Eine Telefonnummer oder E-Mail-Adresse genügt.'
  if (form.email && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,63}$/i.test(form.email))
    errors.email = 'Bitte prüfen Sie die E-Mail-Adresse.'
  if (form.phone && (!/^\+?[\d ()/-]{7,26}$/.test(form.phone) || form.phone.replace(/\D/g, '').length < 7))
    errors.phone = 'Bitte prüfen Sie die Telefonnummer.'
  if (form.postcode && !/^\d{5}$/.test(form.postcode)) errors.postcode = 'Bitte fünf Ziffern eingeben.'
  if (form.message.trim().length < 10 || form.message.length > 8000)
    errors.message = 'Beschreiben Sie das Vorhaben in 10 bis 8.000 Zeichen.'
  if (/[\r\n]/.test(form.subject) || form.subject.length > 150) errors.subject = 'Bitte prüfen Sie den Betreff.'
  return errors
}
