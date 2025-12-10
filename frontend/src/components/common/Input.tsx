import { forwardRef, type InputHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const inputVariants = cva(
  'w-full transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        // TU (Tenant User) - Glass Style
        glass:
          'bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20',
        // TO (Tenant Operator) - Solid Style
        solid:
          'bg-to-card border border-white/10 text-white placeholder:text-white/40 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20',
      },
      inputSize: {
        sm: 'h-9 px-3 text-sm rounded-lg',
        md: 'h-10 px-4 text-sm rounded-xl',
        lg: 'h-12 px-4 text-base rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'glass',
      inputSize: 'md',
    },
  }
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          inputVariants({ variant, inputSize }),
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn('block text-sm font-medium text-white mb-2', className)}
      {...props}
    />
  )
);

Label.displayName = 'Label';

export { Input, Label, inputVariants };
