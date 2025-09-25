import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Fish } from "lucide-react";
import { CartItem } from "@/types/product";

interface HeaderProps {
  cartItems: CartItem[];
  onCartClick: () => void;
}

export function Header({ cartItems, onCartClick }: HeaderProps) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-ocean rounded-lg shadow-float">
            <Fish className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">RioFish</h1>
            <p className="text-xs text-muted-foreground">Premium Freshwater Delivery</p>
          </div>
        </div>

        <Button 
          variant="outline" 
          onClick={onCartClick}
          className="relative"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Cart
          {totalItems > 0 && (
            <Badge 
              variant="default" 
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs bg-accent"
            >
              {totalItems}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}