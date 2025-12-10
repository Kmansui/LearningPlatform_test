import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const badgeVariants = cva(
  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
  {
    variants: {
      variant: {
        // TU variants
        new: 'bg-brand-blue/20 text-brand-blue',
        best: 'bg-brand-purple/20 text-brand-purple',
        sale: 'bg-brand-green/20 text-brand-green',
        // TO variants
        active: 'bg-brand-green/20 text-brand-green',
        featured: 'bg-brand-purple/20 text-brand-purple',
        inactive: 'bg-gray-500/20 text-gray-400',
        // Status variants
        recruiting: 'bg-brand-cyan/20 text-brand-cyan',
        ongoing: 'bg-brand-green/20 text-brand-green',
        ended: 'bg-gray-500/20 text-gray-400',
      },
    },
    defaultVariants: {
      variant: 'new',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}

export { Badge, badgeVariants };
