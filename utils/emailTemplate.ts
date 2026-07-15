import { styles } from './emailStyles';
import { renderMessageHeader, renderMessageInfo, renderMessageBody } from './emailSections';

export function generateEmailTemplate({
  name,
  email,
  phone,
  service,
  subject,
  message,
}: {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}) {
  return `
    <div style="${styles.container}">
      <div style="${styles.wrapper}">
        ${renderMessageHeader()}
        ${renderMessageInfo(name, email, phone, service)}
        ${renderMessageBody(subject, message)}
      </div>
    </div>
  `;
}
