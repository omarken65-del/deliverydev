import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/product";
import { Plus, Minus } from "lucide-react";

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export function ProductCard({ product, quantity, onAddToCart, onUpdateQuantity }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden bg-card shadow-card hover:shadow-float transition-all duration-300 hover-lift">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground line-clamp-1">
            {product.name}
          </h3>
          <Badge 
            variant={product.category === 'fresh' ? 'secondary' : 'default'}
            className="shrink-0 ml-2"
          >
            {product.category === 'fresh' ? 'Fresh' : 'Prepared'}
          </Badge>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {product.weight && (
          <p className="text-xs text-accent font-medium mb-2">
            Weight: {product.weight}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            KSh {product.price.toLocaleString()}
          </span>
          
          {!product.inStock && (
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        {quantity === 0 ? (
          <Button 
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className="w-full"
            variant="premium"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        ) : (
          <div className="flex items-center justify-between w-full gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              className="shrink-0"
            >
              <Minus className="w-4 h-4" />
            </Button>
            
            <span className="flex-1 text-center font-semibold text-lg">
              {quantity}
            </span>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              className="shrink-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}