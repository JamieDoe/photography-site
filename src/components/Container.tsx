import { ElementType, forwardRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ as: Component = 'section', className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn('px-6 [.header+&]:pt-44 [.header+&]:md:pt-32', className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Container.displayName = 'Container';
