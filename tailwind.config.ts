import type { Config } from 'tailwindcss';
import flyonui from 'flyonui';

const config: Config = {
  content: [
    'storyblok/**/*.{vue,js}',
    'components/**/*.{vue,js}',
    'pages/**/*.vue',
    './node_modules/flyonui/dist/js/*.js'
  ],
  theme: {},
  plugins: [
    flyonui,
    require('flyonui/plugin')
  ],
  flyonui: {
    themes: [
      'dark',
      'corporate'
    ],
    darkTheme: 'dark',
  }
};

export default config;
