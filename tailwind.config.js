const { default: flyonui } = require("flyonui");

module.exports = {
  content: [
    'storyblok/**/*.{vue,js}',
    'components/**/*.{vue,js}',
    'pages/**/*.vue',
    './node_modules/flyonui/dist/js/*.js'
  ],
  theme: {},
  plugins: [
    require("flyonui"),
    require("flyonui/plugin")
  ],
  flyonui: {
    themes: [
      "dark",
      "corporate"
    ],
    darkTheme: "dark",
  }
}
