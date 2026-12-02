/** @type {import('tailwindcss').Config} */
// SALT Electrical — every colour below was sampled from the client's own logo and Facebook banner.
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ink: the slanted black panel behind "SALT" in the logo (#151515), warmed a touch so it isn't flat black
        ink: { DEFAULT: '#171512', soft: '#3d3832', mute: '#6a635a' },
        // surface: the cream ground of the logo and the banner (#fef5ec / #fef5f0)
        surface: { DEFAULT: '#fef5ec', deep: '#f6e8d6', paper: '#fffaf4' },
        // action: the orange "ELECTRICAL" bar (#fc9606). Reserved for Call / Quote / links. Always dark text on it.
        action: { DEFAULT: '#fc9606', hover: '#e98700', deep: '#b86400' },
        // steel: the grey end caps of the 5A fuse in the logo (#949492) — secondary line-art and rules
        steel: { DEFAULT: '#949492', light: '#c9c7c2', dark: '#5e5d5a' },
        // fuse: the cream body of the BS 1362 fuse in the logo — illustration fill only
        fuse: '#fbecd2',
      },
      fontFamily: {
        // Heavy italic grotesk, close in spirit to the logo's slanted white lettering
        display: ['"Chivo Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Chivo Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        // The printing on the fuse ("BS 1362") and on wiring drawings
        mono: ['"Chivo Mono Variable"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      maxWidth: { site: '80rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.2,.7,.2,1)', snap: 'cubic-bezier(.3,1.4,.5,1)' },
    },
  },
  plugins: [],
};
