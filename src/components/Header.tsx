import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Fish, LogOut } from "lucide-react";
import { CartItem } from "@/types/product";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  cartItems: CartItem[];
  onCartClick: () => void;
}

export function Header({ cartItems, onCartClick }: HeaderProps) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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

        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden md:block text-sm">
              <span className="text-muted-foreground">Welcome back, </span>
              <span className="font-medium text-primary">{user.username}</span>
            </div>
          )}
          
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

          {user && (
            <>
              {user.role === 'admin' && (
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/admin')}
                  className="text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Admin Panel
                </Button>
              )}
              <Button 
                variant="ghost" 
                onClick={handleLogout}
                className="text-muted-foreground hover:text-primary"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}