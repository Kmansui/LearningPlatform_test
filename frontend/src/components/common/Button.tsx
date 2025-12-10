import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        // TU (Tenant User) variants
        primary: 'gradient-bg text-white hover:opacity-90 focus:ring-brand-purple',
        outline: 'border border-white/20 text-white hover:bg-white/10 focus:ring-white/50',
        ghost: 'text-white hover:bg-white/10 focus:ring-white/50',
        // TO (Tenant Operator) variants
        'to-primary': 'bg-brand-green text-black hover:bg-brand-green/90 focus:ring-brand-green',
        'to-secondary': 'bg-to-card text-white hover:bg-to-card/80 focus:ring-brand-purple',
        'to-destructive': 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
        'to-ghost': 'text-to-text hover:bg-white/10 focus:ring-white/50',
      },
      size: {
        sm: 'h-8 px-3 text-sm rounded-lg',
        md: 'h-10 px-4 text-sm rounded-xl',
        lg: 'h-12 px-6 text-base rounded-xl',
        icon: 'h-10 w-10 rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
