/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // African earth tones
        terracotta: {
          DEFAULT: '#C1440E',
          light: '#D2601A',
          dark: '#A3360A',
        },
        ochre: {
          DEFAULT: '#D4A017',
          light: '#E8B84B',
          dark: '#B8860B',
        },
        deepBrown: {
          DEFAULT: '#5C3317',
          light: '#7A4A2E',
          dark: '#3E1F00',
        },
        warmCream: {
          DEFAULT: '#FDF6EC',
          light: '#FFFBF5',
          dark: '#FAF0DC',
        },
        espresso: {
          DEFAULT: '#2C1A0E',
          light: '#4A3528',
        },
        taupe: {
          DEFAULT: '#7A5C44',
          light: '#9A7B5E',
        },
        earthyGreen: {
          DEFAULT: '#4A7C59',
          light: '#6B9978',
          dark: '#355C42',
        },
        brightOchre: {
          DEFAULT: '#F0A500',
          light: '#FFC040',
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Lato', 'Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        warm: "0 4px 20px -4px rgba(193, 68, 14, 0.15)",
        "warm-lg": "0 16px 48px -12px rgba(92, 51, 23, 0.3)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "fade-in": "fade-in 0.4s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "shimmer": "shimmer 2s linear infinite",
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #C1440E 0%, #D4A017 100%)',
        'earth-gradient': 'linear-gradient(135deg, #5C3317 0%, #C1440E 50%, #D4A017 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FDF6EC 0%, #FAF0DC 100%)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
