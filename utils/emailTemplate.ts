import { styles } from './emailStyles';
import { renderMessageHeader, renderMessageInfo, renderMessageBody } from './emailSections';

export function generateEmailTemplate({
  name,
  email,
  service,
  subject,
  message,
}: {
  name: string;
  email: string;
  service: string;
  subject: string;
  message: string;
}) {
  return `
    <div style="${styles.container}">
      <div style="${styles.wrapper}">
        ${renderMessageHeader()}
        ${renderMessageInfo(name, email, service)}
        ${renderMessageBody(subject, message)}
      </div>
    </div>
  `;
}
