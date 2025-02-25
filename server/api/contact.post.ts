import { generateEmailTemplate } from '../../utils/emailTemplate';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { sendMail } = useNodeMailer();

  const mailOptions = {
    to: 'info@mehdi-co.com',
    subject: 'Neue Kontaktformular Mitteilung',
    html: generateEmailTemplate(body),
    replyTo: body.email,
  };

  try {
    await sendMail(mailOptions);
    return { success: true, message: 'E-Mail erfolgreich gesendet.' };
  } catch (error) {
    console.error('Fehler beim Senden der E-Mail:', error);
    return { success: false, message: 'E-Mail konnte nicht gesendet werden.' };
  }
});