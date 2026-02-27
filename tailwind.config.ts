import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Semantic colors - mapped to CSS variables for theming
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        foreground: 'var(--color-foreground)',
        background: 'var(--color-background)',
        muted: 'var(--color-muted)',
        'muted-foreground': 'var(--color-muted-foreground)',
        border: 'var(--color-border)',
        ring: 'var(--color-ring)',

        // Status colors
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',

        // Neumorphic colors
        'neu-base': 'var(--color-neu-base)',
        'neu-raised': 'var(--color-neu-raised)',
        'neu-pressed': 'var(--color-neu-pressed)',
      },
      fontFamily: {
        sans: ['Inter'],
        heading: ['Inter'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
      },
      spacing: {
        // Touch target minimum (44px)
        touch: '44px',
        // Common spacing values
        '4.5': '18px',
        '13': '52px',
        '15': '60px',
        '18': '72px',
      },
      borderRadius: {
        'theme-sm': '8px',
        'theme-md': '12px',
        'theme-lg': '16px',
        'theme-xl': '20px',
        'theme-2xl': '24px',
        'theme-full': '9999px',
      },
      // Platform-specific shadows
      boxShadow: {
        'neu-raised': '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)',
        'neu-pressed': 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)',
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
      // Animation durations
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },
    },
  },
  plugins: [],
} satisfies Config
