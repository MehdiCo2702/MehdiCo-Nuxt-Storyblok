import { generateEmailTemplate } from '../../utils/emailTemplate';
import { inquiryErrors } from '../../utils/contactValidation';

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const field = (key: string) => typeof body?.[key] === 'string' ? body[key].trim() : '';
  const inquiry = {
    name: field('name'), email: field('email'), phone: field('phone'),
    message: field('message'), service: field('service'), postcode: field('postcode'),
    timeframe: field('timeframe'), subject: field('subject') || 'Projektanfrage über mehdi-co.com',
  };
  if (Object.keys(inquiryErrors(inquiry)).length || inquiry.email.length > 254 ||
      inquiry.service.length > 200 || inquiry.timeframe.length > 100) {
    setResponseStatus(event, 400);
    return { success: false, message: 'Bitte prüfen Sie die Eingaben.' };
  }
  const { sendMail } = useNodeMailer();
  const details = [
    inquiry.postcode && 'PLZ: ' + inquiry.postcode,
    inquiry.timeframe && 'Wunschzeitraum: ' + inquiry.timeframe,
    inquiry.message,
  ].filter(Boolean).map(escapeHtml).join('<br>');
  const mailOptions = {
    to: 'info@mehdi-co.com',
    subject: inquiry.subject,
    html: generateEmailTemplate({
      name: escapeHtml(inquiry.name), email: escapeHtml(inquiry.email),
      phone: escapeHtml(inquiry.phone), service: escapeHtml(inquiry.service),
      subject: escapeHtml(inquiry.subject), message: details,
    }),
    ...(inquiry.email ? { replyTo: inquiry.email } : {}),
  };

  try {
    await sendMail(mailOptions);
    return { success: true, message: 'E-Mail erfolgreich gesendet.' };
  } catch {
    setResponseStatus(event, 502);
    return { success: false, message: 'E-Mail konnte nicht gesendet werden.' };
  }
});
