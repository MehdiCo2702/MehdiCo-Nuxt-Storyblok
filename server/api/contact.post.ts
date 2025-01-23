import { generateEmailTemplate } from '../../utils/emailTemplate';

// @ts-ignore
export default defineEventHandler(async (event) => {
  // @ts-ignore
  const body = await readBody(event);
  // @ts-ignore
  const { sendMail } = useNodeMailer();

  const mailOptions = {
    to: 'contact@yassaaa.com',
    subject: 'New Contact Form Submission',
    html: generateEmailTemplate(body),
    replyTo: body.email,
  };

  try {
    await sendMail(mailOptions);
    return { success: true, message: 'Email sent successfully.' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send email.' };
  }
});