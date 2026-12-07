/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Paleta basada en #F2BF63 (dorado/ámbar)
        // Los colores de superficie/texto se resuelven con variables CSS para
        // soportar los temas oscuro (por defecto) y claro ([data-theme="light"]).
        accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        'accent-light': 'rgb(var(--color-accent-light-rgb) / <alpha-value>)',
        'accent-dark': 'rgb(var(--color-accent-dark-rgb) / <alpha-value>)',
        bg: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
        surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        'surface-elevated': 'rgb(var(--color-surface-elevated-rgb) / <alpha-value>)',
        'surface-hover': 'rgb(var(--color-surface-hover-rgb) / <alpha-value>)',
        text: 'rgb(var(--color-text-rgb) / <alpha-value>)',
        'text-muted': 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
        'text-dim': 'rgb(var(--color-text-dim-rgb) / <alpha-value>)',
        border: 'rgb(var(--color-border-rgb) / <alpha-value>)',
        'border-light': 'rgb(var(--color-border-light-rgb) / <alpha-value>)',
        // Tinta sobre acento: siempre oscura en ambos temas.
        ink: '#171B18',
        white: '#FFFFFF',
        black: '#000000',
      },
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        body: ['DM Sans', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // h1: 89.984px, weight 500, line-height 97.18px
        'h1-custom': ['89.984px', { lineHeight: '97.1827px', fontWeight: '500', letterSpacing: '0', textTransform: 'none' }],
        // h2: 48px, weight 600, line-height 52.8px
        'h2-custom': ['48px', { lineHeight: '52.8px', fontWeight: '600', letterSpacing: '0', textTransform: 'none' }],
        // h3: 32px, weight 600, line-height 35.2px
        'h3-custom': ['32px', { lineHeight: '35.2px', fontWeight: '600', letterSpacing: '0', textTransform: 'none' }],
        // p: 20px, weight 400, line-height 32px
        'p-custom': ['20px', { lineHeight: '32px', fontWeight: '400', letterSpacing: '0', textTransform: 'none' }],
        // a: 16px, weight 600, line-height 25.6px
        'link-custom': ['16px', { lineHeight: '25.6px', fontWeight: '600', letterSpacing: '0', textTransform: 'none' }],
        // button: 16px, weight 500, line-height 24px
        'btn-custom': ['16px', { lineHeight: '24px', fontWeight: '500', letterSpacing: '0', textTransform: 'none' }],
        // nav: 16px, weight 400, line-height 25.6px
        'nav-custom': ['16px', { lineHeight: '25.6px', fontWeight: '400', letterSpacing: '0', textTransform: 'none' }],
        // footer: 16px, weight 400, line-height 25.6px
        'footer-custom': ['16px', { lineHeight: '25.6px', fontWeight: '400', letterSpacing: '0', textTransform: 'none' }],
        // Responsive versions
        'h1-responsive': ['clamp(48px, 8vw, 89.984px)', { lineHeight: '1.08', fontWeight: '500' }],
        'h2-responsive': ['clamp(32px, 5vw, 48px)', { lineHeight: '1.1', fontWeight: '600' }],
        'h3-responsive': ['clamp(24px, 3.5vw, 32px)', { lineHeight: '1.1', fontWeight: '600' }],
        'p-responsive': ['clamp(16px, 2.5vw, 20px)', { lineHeight: '1.6', fontWeight: '400' }],
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2rem',
        'space-2xl': '3rem',
        'space-3xl': '4rem',
        'space-4xl': '6rem',
      },
      borderRadius: {
        'radius-sm': '0.25rem',
        'radius-md': '0.5rem',
        'radius-lg': '0.75rem',
        'radius-xl': '1rem',
        'radius-2xl': '1.5rem',
      },
      screens: {
        'xs': '360px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
      aspectRatio: {
        'hero-desktop': '16 / 9',
        'hero-mobile': '4 / 5',
        'card': '4 / 3',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(180deg, rgba(23,27,24,0) 0%, rgba(23,27,24,0.3) 40%, rgba(23,27,24,0.8) 100%)',
        'hero-overlay-strong': 'linear-gradient(180deg, rgba(23,27,24,0.15) 0%, rgba(23,27,24,0.5) 50%, rgba(23,27,24,0.9) 100%)',
      },
    },
  },
  plugins: [],
};