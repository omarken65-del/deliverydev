import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Cart } from "@/components/Cart";
import { Checkout } from "@/components/Checkout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { products } from "@/data/products";
import { Fish, Award, Truck, Leaf } from "lucide-react";

const Index = () => {
  const [currentView, setCurrentView] = useState<'shop' | 'cart' | 'checkout'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fresh' | 'prepared'>('all');
  const productsSectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);
  
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeItem,
    getItemQuantity,
    clearCart
  } = useCart();

  const scrollToProducts = () => {
    productsSectionRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
  };

  const handlePaymentSuccess = (transactionId: string) => {
    clearCart();
    toast({
      title: "Payment successful!",
      description: `Transaction ID: ${transactionId}. Your order will be delivered soon.`,
    });
    setCurrentView('shop');
  };

  const handleBackToShopping = () => {
    setCurrentView('shop');
  };

  const filteredProducts = products.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  );

  if (currentView === 'checkout') {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItems={cartItems} onCartClick={() => setCurrentView('cart')} />
        
        <main className="container mx-auto px-4 py-8">
          <Checkout
            cartItems={cartItems}
            onPaymentSuccess={handlePaymentSuccess}
            onBack={() => setCurrentView('cart')}
          />
        </main>
      </div>
    );
  }

  if (currentView === 'cart') {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItems={cartItems} onCartClick={() => setCurrentView('shop')} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="mb-4">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentView('shop')}
              className="mb-4"
            >
              ← Continue Shopping
            </Button>
          </div>
          
          <Cart
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onCheckout={handleCheckout}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartItems={cartItems} onCartClick={() => setCurrentView('cart')} />
      
      <main>
        {/* Hero Section */}
        <Hero onShopNow={scrollToProducts} />
        
        {/* Features Section */}
        <section className="py-16 bg-gradient-fresh">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Fish className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Fresh From Source</h3>
                <p className="text-sm text-muted-foreground">Directly from pristine lakes and ponds</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">Carefully selected for exceptional flavor</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">Fresh fish delivered to your door</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Sustainable</h3>
                <p className="text-sm text-muted-foreground">Locally sourced and environmentally friendly</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section ref={productsSectionRef} className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Our Premium Selection
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From fresh lake fish to artisan prepared specialties, discover the finest freshwater varieties
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex justify-center mb-8">
              <div className="flex gap-2 p-1 bg-muted rounded-lg">
                {[
                  { key: 'all', label: 'All Products' },
                  { key: 'fresh', label: 'Fresh & Traditional' },
                  { key: 'prepared', label: 'Prepared Specialties' }
                ].map((category) => (
                  <Button
                    key={category.key}
                    variant={selectedCategory === category.key ? "default" : "ghost"}
                    onClick={() => setSelectedCategory(category.key as any)}
                    className="rounded-md"
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getItemQuantity(product.id)}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={updateQuantity}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 bg-gradient-fresh">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto shadow-premium">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl md:text-3xl text-primary">
                  Our Promise
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-lg text-muted-foreground">
                  At RioFish, we specialize in premium freshwater fish sourced from the region's pristine lakes and ponds. 
                  Our passion is delivering the highest quality lake and pond-raised fish, carefully selected for their 
                  exceptional flavor, texture, and freshness.
                </p>
                <p className="text-muted-foreground">
                  Each fish represents our commitment to providing the finest freshwater varieties straight from local waters to your table.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  <Badge variant="secondary">Local Sourcing</Badge>
                  <Badge variant="secondary">Premium Quality</Badge>
                  <Badge variant="secondary">Fresh Delivery</Badge>
                  <Badge variant="secondary">Sustainable Fishing</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-accent rounded-lg">
              <Fish className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">RioFish</h3>
              <p className="text-sm opacity-80">Premium Freshwater Delivery</p>
            </div>
          </div>
          <Separator className="my-4 bg-primary-foreground/20" />
          <p className="text-sm opacity-80">
            © 2024 RioFish. Delivering the finest freshwater fish from pristine local waters.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
