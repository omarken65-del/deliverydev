import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-lake.jpg";

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-float">
          Discover the Finest<br />
          <span className="text-accent">Freshwater Fish</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          Premium lake and pond-raised fish, delivered fresh from pristine local waters to your table
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="accent"
            onClick={onShopNow}
            className="text-lg px-8 py-6 h-auto"
          >
            Shop Fresh Fish
            <ArrowDown className="ml-2 w-5 h-5" />
          </Button>
          
          <div className="text-center">
            <p className="text-sm text-white/80">
              ✨ Pure • Local • Exceptional ✨
            </p>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-accent/20 rounded-full animate-ripple hidden md:block" />
      <div className="absolute top-20 right-20 w-12 h-12 bg-accent/30 rounded-full animate-float hidden md:block" />
    </section>
  );
}