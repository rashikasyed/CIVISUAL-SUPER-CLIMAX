import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-xl border border-[#E2E8F0] bg-[#F4F7F9] text-[#1A202C] shadow-sm',
        className
      )}
      {...props}
    />
  )
);

Card.displayName = 'Card';

export { Card };
