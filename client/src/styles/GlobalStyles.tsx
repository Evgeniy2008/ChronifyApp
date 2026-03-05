import { Global, css } from '@emotion/react';

export const GlobalStyles = () => (
  <Global
    styles={css`
      :root {
        --bg-primary: #0b1020;
        --bg-secondary: #111832;
        --surface: #151f3f;
        --surface-alt: #0f1731;
        --border: #26315a;
        --text-primary: #ecf1ff;
        --text-secondary: #aab5d9;
        --accent: #5b8cff;
        --accent-soft: rgba(91, 140, 255, 0.2);
        --success-soft: rgba(56, 217, 169, 0.2);
        --warning-soft: rgba(255, 194, 102, 0.2);
        --danger-soft: rgba(255, 107, 107, 0.2);
        --shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.25);
        --shadow-md: 0 14px 36px rgba(0, 0, 0, 0.3);
      }

      [data-theme='light'] {
        --bg-primary: #f4f7ff;
        --bg-secondary: #ffffff;
        --surface: #ffffff;
        --surface-alt: #f7f9ff;
        --border: #dce4ff;
        --text-primary: #1a2447;
        --text-secondary: #5a678f;
        --accent: #4169e1;
        --accent-soft: rgba(65, 105, 225, 0.18);
        --success-soft: rgba(46, 204, 113, 0.18);
        --warning-soft: rgba(255, 193, 7, 0.2);
        --danger-soft: rgba(231, 76, 60, 0.18);
        --shadow-sm: 0 6px 20px rgba(26, 36, 71, 0.08);
        --shadow-md: 0 14px 40px rgba(26, 36, 71, 0.14);
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
          'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
          sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        background: var(--bg-primary);
        color: var(--text-primary);
        transition: background-color 0.2s ease, color 0.2s ease;
        overflow-x: hidden;
      }

      button {
        font-family: inherit;
      }

      input {
        font-family: inherit;
      }
    `}
  />
);
