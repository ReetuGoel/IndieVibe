import React, { createContext, useContext } from 'react';
import { cn } from '../../lib/utils';

interface SheetContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SheetContext = createContext<SheetContextType | undefined>(undefined);

interface SheetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export const Sheet: React.FC<SheetProps> = ({ open = false, onOpenChange, children }) => {
  return (
    <SheetContext.Provider value={{ open, onOpenChange: onOpenChange || (() => {}) }}>
      {children}
      {open && (
        <div className="fixed inset-0 z-50">
          <div 
            className="fixed inset-0 bg-black/50" 
            onClick={() => onOpenChange?.(false)}
          />
          {children}
        </div>
      )}
    </SheetContext.Provider>
  );
};

interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'left' | 'right' | 'top' | 'bottom';
}

export const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  ({ className, side = 'right', children, ...props }, ref) => {
    const context = useContext(SheetContext);
    if (!context?.open) return null;

    const sideClasses = {
      left: 'left-0 top-0 h-full border-r animate-slide-in-from-left',
      right: 'right-0 top-0 h-full border-l animate-slide-in-from-right',
      top: 'top-0 left-0 w-full border-b animate-slide-in-from-top',
      bottom: 'bottom-0 left-0 w-full border-t animate-slide-in-from-bottom'
    };

    return (
      <div
        ref={ref}
        className={cn(
          'fixed z-50 bg-white p-6 shadow-lg transition-all duration-300',
          sideClasses[side],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
SheetContent.displayName = 'SheetContent';

export const SheetHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className
}) => (
  <div className={cn('flex flex-col space-y-2 text-center sm:text-left', className)}>
    {children}
  </div>
);

export const SheetTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn('text-lg font-semibold text-gray-900', className)}
      {...props}
    />
  )
);
SheetTitle.displayName = 'SheetTitle';