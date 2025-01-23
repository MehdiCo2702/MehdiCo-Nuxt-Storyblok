import { styles } from './emailStyles';
import { renderUserInfo, renderMessage } from './emailSections';

export function generateEmailTemplate({
  name,
  email,
  service,
  message,
}: {
  name: string;
  email: string;
  service: string;
  message: string;
}) {
  return `
    <div style="${styles.container}">
      <h2 style="${styles.heading}">New Contact Form Submission</h2>
      ${renderUserInfo(name, email, service)}
      ${renderMessage(message)}
    </div>
  `;
}