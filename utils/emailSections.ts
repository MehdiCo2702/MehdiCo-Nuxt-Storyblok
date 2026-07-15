import { styles } from './emailStyles';

export function renderMessageHeader() {
  return `<h2 style="${styles.header}">Neue Anfrage erhalten</h2>`;
}

export function renderMessageInfo(name: string, email: string, phone: string, service: string) {
  return `
    <div style="${styles.info}">
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      <p><strong>Telefonnummer:</strong> ${phone}</p>
      <p><strong>Dienstleistung:</strong> ${service}</p>
    </div>
  `;
}

export function renderMessageBody(subject: string, message: string) {
  return `
    <div style="${styles.body}">
      <div style="${styles.subject}">Betreff: ${subject}</div>
      <p style="${styles.message}">${message}</p>
    </div>
  `;
}
