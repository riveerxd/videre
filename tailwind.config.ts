/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lexend Variable', 'Lexend Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: 'var(--brand)',
        accent: {
          DEFAULT: 'var(--accent)',
          strong: 'var(--accent-strong)',
          foreground: '#ffffff',
        },
        tint: {
          DEFAULT: 'var(--tint)',
          strong: 'var(--tint-strong)',
        },
        page: 'var(--page)',
        surface: 'var(--surface)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted)',
        },
        line: 'var(--line)',
        danger: 'var(--danger)',
        // names the sheet component from shadcn still uses
        background: 'var(--surface)',
        foreground: 'rgb(var(--ink-rgb) / <alpha-value>)',
        border: 'var(--line)',
        ring: 'var(--accent)',
        primary: {
          DEFAULT: 'var(--accent)',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: 'var(--tint)',
          foreground: 'rgb(var(--ink-rgb) / <alpha-value>)',
        },
      },
      borderRadius: {
        control: 'var(--radius-control)',
        panel: 'var(--radius-panel)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
