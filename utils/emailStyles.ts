// Reusable email-safe styles with mobile responsiveness
export const styles = {
  container: `
    min-height: 100vh;
    padding: 5%;
    background-color: #fff8ef;
    @media (max-width: 768px) {
      padding: 20px;
    }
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
    @media (max-width: 768px) {
      padding: 20px;
      gap: 15px;
    }
  `,
  // Using a mobile-first approach for the header
  header: `
    text-align: center;
    font-size: 24px !important; /* Base size for mobile */
    font-weight: bold;
    text-decoration: underline;
    text-underline-offset: 4px;
    color: black;
    max-width: 100%;
    @media (min-width: 768px) {
      font-size: 38px !important; /* Larger size for desktop */
    }
  `,
  info: `
    display: flex;
    padding: 20px;
    flex-direction: column;
    gap: 10px;
    align-self: start;
    font-size: 1.1rem;
    color: black;
    width: 100%;
    box-sizing: border-box;
    @media (max-width: 768px) {
      padding: 15px;
      font-size: 1rem;
      gap: 8px;
    }
  `,
  body: `
    background-color: white;
    padding: 20px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
    color: black;
    width: 100%;
    box-sizing: border-box;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1)) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.06));
    @media (max-width: 768px) {
      padding: 15px;
      gap: 15px;
    }
  `,
  subject: `
    font-size: 1.1rem;
    font-weight: bold;
    padding-bottom: 8px;
    border-bottom: 4px solid #de943d;
    @media (max-width: 768px) {
      font-size: 1rem;
      padding-bottom: 6px;
      border-bottom-width: 3px;
    }
  `,
  message: `
    white-space: pre-wrap;
    flex-grow: 1;
    word-break: break-word;
  `,
};