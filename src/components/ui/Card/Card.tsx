import type { FC, HTMLAttributes, ReactNode } from 'react'
import { type VariantProps } from 'tailwind-variants'
import { cardVariants } from './cardVariants'


interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  children: ReactNode
}

export const Card: FC<CardProps> = ({
  children,
  variant,
  className,
  ...props
}) => {
  return (
    <div
      className={cardVariants({
        variant,
        className,
      })}
      {...props}
    >
      {children}
    </div>
  )
}