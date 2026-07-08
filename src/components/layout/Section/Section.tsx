import type { FC, HTMLAttributes, ReactNode } from 'react'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  title: string
  action?: ReactNode
  children: ReactNode
}

export const Section: FC<SectionProps> = ({
  title,
  action,
  children,
  className,
  ...props
}) => {
  return (
    <section
      className={className}
      {...props}
    >
      <div className="mb-cluster flex items-center justify-between">
        <h2 className="font-heading text-heading font-semibold text-primary">
          {title}
        </h2>

        {action}
      </div>

      {children}
    </section>
  )
}
