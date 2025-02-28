// Reusable email-safe styles
export const styles = {
  container: `
    height: 100vh;
    padding: 80px;
    background-color: #fff8ef;
  `,
  wrapper: `
    border: 4px solid #de943d;
    background-color: #fff8ef;
    padding: 40px;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-sizing: border-box;
  `,
  header: `
    text-align: center;
    font-size: 38px;
    font-weight: bold;
    text-decoration: underline;
    text-underline-offset: 4px;
    color: black;
  `,
  info: `
    display: flex;
    padding: 20px;
    flex-direction: column;
    gap: 10px;
    align-self: start;
    font-size: 18px;
    color: black;
  `,
  body: `
    background-color: white;
    padding: 20px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
    color: black;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1)) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.06));
  `,
  subject: `
    font-size: 18px;
    font-weight: bold;
    padding-bottom: 8px;
    border-bottom: 4px solid #de943d;
  `,
  message: `
    white-space: pre-wrap;
    flex-grow: 1;
  `,
};
