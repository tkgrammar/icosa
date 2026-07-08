import { tv } from 'tailwind-variants'
export const cardVariants = tv({
  base: [
    'rounded-card',
    'border',
    'border-default',
    'bg-surface',
    'shadow-card',
    'transition-all',
  ],

  variants: {
    variant: {
      default: [
        'p-card',
      ],

      interactive: [
        'cursor-pointer',
        'hover:-translate-y-xs',
        'hover:bg-surface-hover',
        'hover:shadow-elevated',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-focus',
        'focus:ring-offset-2',
        'focus:ring-offset-background',
      ],

      cover: [
        'group',
        'relative',
        'min-h-96',
        'overflow-hidden',
        'border-0',
        'bg-surface',
        'p-0',
        'cursor-pointer',
        'hover:-translate-y-xs',
        'hover:shadow-elevated',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-focus',
        'focus:ring-offset-2',
        'focus:ring-offset-background',
      ],
    },
  },

  defaultVariants: {
    variant: 'default',
  },
})