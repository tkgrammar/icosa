import type { FC, HTMLAttributes, ReactNode } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const cardVariants = tv({
  base: [
    'rounded-lg',
    'border',
    'border-gray-700',
    'bg-gray-900',
    'p-6',
    'shadow-sm',
  ],
})

interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  children: ReactNode
}

export const Card: FC<CardProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cardVariants({
        className,
      })}
      {...props}
    >
      {children}
    </div>
  )
}