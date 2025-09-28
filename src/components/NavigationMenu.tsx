import { X, Home, User, Package, Heart, HelpCircle, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Separator } from './ui/separator';

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onViewChange: (view: string) => void;
}

export function NavigationMenu({ isOpen, onClose, currentView, onViewChange }: NavigationMenuProps) {
  const handleViewChange = (view: string) => {
    onViewChange(view);
    onClose();
  };

  const menuItems = [
    { id: 'shop', label: 'Shop', icon: Home },
    { id: 'orders', label: 'Order History', icon: Package },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
    { id: 'admin', label: 'Admin Dashboard', icon: Settings }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Menu</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </SheetTitle>
        </SheetHeader>

        <div className="py-6">
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => handleViewChange(item.id)}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          <Separator className="my-6" />

          <div className="space-y-4">
            <div className="px-3">
              <h3 className="font-medium text-sm text-gray-900 mb-2">Quick Links</h3>
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sm"
                  onClick={() => handleViewChange('shop')}
                >
                  New Arrivals
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sm"
                  onClick={() => handleViewChange('shop')}
                >
                  Sale Items
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sm"
                  onClick={() => handleViewChange('shop')}
                >
                  Gift Cards
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}