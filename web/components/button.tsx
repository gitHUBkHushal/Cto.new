import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-primary-600 text-text-inverse hover:bg-primary-700 focus:ring-primary-500',
        secondary: 'bg-background-secondary border border-border-primary text-text-primary hover:bg-background-tertiary focus:ring-primary-500',
        outline: 'border border-border-primary text-text-primary bg-transparent hover:bg-background-secondary focus:ring-primary-500',
        ghost: 'text-text-primary hover:bg-background-secondary hover:text-text-primary focus:ring-primary-500',
        link: 'text-primary-600 underline-offset-4 hover:underline focus:ring-primary-500',
        danger: 'bg-semantic-error text-text-inverse hover:bg-red-700 focus:ring-semantic-error',
        brand: 'bg-brand text-brand hover:bg-brand-hover focus:ring-brand',
        'brand-outline': 'border-brand text-brand bg-transparent hover:bg-brand-light focus:ring-brand',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-10 px-4 py-2',
        lg: 'h-11 px-8 text-base',
        xl: 'h-12 px-8 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'