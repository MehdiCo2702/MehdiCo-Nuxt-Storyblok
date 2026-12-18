import { generateEmailTemplate } from '../../utils/emailTemplate';
import { inquiryErrors } from '../../utils/contactValidation';

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default defineEventHandler(async (event) => {
  if (Number(event?.node?.req?.headers?.['content-length']) > 2800000) {
    setResponseStatus(event, 413);
    return { success: false, message: 'Bilder zu groß.' };
  }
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
  const photos: unknown = body?.photos ?? [];
  const invalidPhoto = () => {
    setResponseStatus(event, 400);
    return { success: false, message: 'Ungültiges Foto.' };
  };
  if (!Array.isArray(photos) || photos.length > 3) return invalidPhoto();
  const attachments = [];
  for (const encoded of photos) {
    if (typeof encoded !== 'string' || encoded.length > 880000 || encoded.length % 4 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return invalidPhoto();
    const content = Buffer.from(encoded, 'base64');
    if (content.length < 100 || content.readUInt16BE(0) !== 0xffd8 || content[2] !== 0xff ||
        content.readUInt16BE(content.length - 2) !== 0xffd9) return invalidPhoto();
    attachments.push({ filename: 'Projekt-' + (attachments.length + 1) + '.jpg', content, contentType: 'image/jpeg' });
  }
  const { sendMail } = useNodeMailer();
  const details = [
    inquiry.postcode && 'PLZ: ' + inquiry.postcode,
    inquiry.timeframe && 'Wunschzeitraum: ' + inquiry.timeframe,
    inquiry.message,
  ].filter(Boolean).map(escapeHtml).join('<br>');
  const mailOptions = {
    to: 'info@mehdi-co.com',
    ...(attachments.length ? { attachments } : {}),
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
