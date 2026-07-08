import type { FC, ButtonHTMLAttributes, ReactNode } from 'react'
import { tv, type  VariantProps } from 'tailwind-variants'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>,  VariantProps<typeof button>  {
  children: ReactNode
}

const button = tv({
  base: [
    'rounded-control',
    'font-semibold',
    'transition-colors',
    'duration-200',
    'ease-standard',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-focus',
    'focus:ring-offset-2',
    'focus:ring-offset-background',
  ],

  variants: {
    variant: {
      primary: [
        'bg-brand-accent',
        'text-inverse',
        'hover:bg-brand-accent-muted',
      ],
      secondary: [
        'border',
        'border-default',
        'bg-surface-elevated',
        'text-primary',
        'hover:bg-surface-hover',
      ],
      ghost: [
        'text-secondary',
        'hover:bg-surface-hover',
        'hover:text-primary',
      ],
    },

    size: {
      sm: 'px-md py-xs text-caption',
      md: 'px-control-x py-control-y text-body',
      lg: 'px-xl py-md text-lead',
    },
  },

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export const Button: FC<ButtonProps> = ({
  children,
  className,
  variant,
  size,
  ...props
}) => {
  return (
    <button
      className={button({
        variant,
        size,
        className,
      })}
      {...props}
    >
      {children}
    </button>
  )
}
