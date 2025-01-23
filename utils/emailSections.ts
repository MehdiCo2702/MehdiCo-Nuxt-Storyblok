import { styles } from './emailStyles';

export function renderUserInfo(name: string, email: string, service?: string) {
  return `
    <div style="${styles.section}">
      <p style="${styles.text}">
        <strong style="${styles.label}">Name:</strong> 
        <span>${name}</span>
      </p>
      <p style="${styles.text}">
        <strong style="${styles.label}">Email:</strong> 
        <span>${email}</span>
      </p>
      ${service ? `
      <p style="${styles.text}">
        <strong style="${styles.label}">Service:</strong> 
        <span>${service}</span>
      </p>
      ` : ''}
    </div>
  `;
}

export function renderMessage(message: string) {
  return `
    <div style="${styles.section}">
      <strong style="${styles.label}">Message:</strong>
      <p style="${styles.message}">${message}</p>
    </div>
  `;
}