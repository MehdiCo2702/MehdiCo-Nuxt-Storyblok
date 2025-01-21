// /server/api/contact.post.js
import nodemailer from 'nodemailer';

export default defineEventHandler(async (event) => {
  const { nmUser, nmPass, nmHost, nmPort, nmSecure } = useRuntimeConfig(event);
  const body = await readBody(event);

  // Create a transporter object using SMTP transport
  const transporter = nodemailer.createTransport({
    host: nmHost,
    port: nmPort,
    secure: nmSecure,
    auth: {
      user: nmUser,
      pass: nmPass,
    },
  });

  // Define the email options
  const mailOptions = {
    from: '"Yassaaa Support" <support@yassaaa.com>', // Sender address
    to: 'contact@yassaaa.com', // List of recipients
    subject: 'New Contact Form Submission',
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #4CAF50;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Message:</strong></p>
        <p style="padding: 10px; border-left: 4px solid #4CAF50;">${body.message}</p>
        <p style="font-size: 0.9em; color: #777;">This email was sent from the contact form on your website.</p>
      </div>
    `,
    replyTo: body.email, // Set the user's email as the reply-to address
  };

  try {
    // Send the email
    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Email sent successfully.' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send email.' };
  }
});
