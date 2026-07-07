import type { FC, ButtonHTMLAttributes, ReactNode } from 'react'
import { tv, type  VariantProps } from 'tailwind-variants'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>,  VariantProps<typeof button>  {
  children: ReactNode
}

const button = tv({
  base: [
    'rounded-md',
    'font-semibold',
    'transition-colors',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
  ],

  variants: {
    variant: {
      primary: 'bg-blue-600 text-white hover:bg-blue-700',
    },

    size: {
      md: 'px-4 py-2 text-base',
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