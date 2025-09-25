import { Product } from "@/types/product";
import tilapiaImage from "@/assets/tilapia.jpg";
import nilePerchImage from "@/assets/nile-perch.jpg";
import smokedFishImage from "@/assets/smoked-fish.jpg";
import sundriedFishImage from "@/assets/sundried-fish.jpg";
import fishSausagesImage from "@/assets/fish-sausages.jpg";
import fishBurgersImage from "@/assets/fish-burgers.jpg";

export const products: Product[] = [
  // Fresh & Traditional Products
  {
    id: "tilapia",
    name: "Fresh Tilapia",
    description: "Known for its mild, sweet flavor and lean, white flesh. Perfect for grilling, baking, or frying, it's a favorite among seafood enthusiasts.",
    price: 800,
    image: tilapiaImage,
    category: "fresh",
    inStock: true,
    weight: "1-2kg",
    features: ["Mild sweet flavor", "Lean white flesh", "Versatile cooking"]
  },
  {
    id: "smoked-fish",
    name: "Smoked Fish",
    description: "Traditional smoked fish with rich, deep flavors. Expertly prepared using time-honored smoking techniques for an authentic taste experience.",
    price: 1200,
    image: smokedFishImage,
    category: "fresh",
    inStock: true,
    weight: "500g-1kg",
    features: ["Traditional smoking", "Rich flavor", "Ready to eat"]
  },
  {
    id: "nile-perch",
    name: "Nile Perch",
    description: "Indulge in the succulent and tender meat celebrated for its rich taste and firm texture. Perfect for pan-searing or gourmet meals.",
    price: 1500,
    image: nilePerchImage,
    category: "fresh",
    inStock: true,
    weight: "2-3kg",
    features: ["Rich taste", "Firm texture", "Premium quality"]
  },
  {
    id: "sundried-fish",
    name: "Sundried Fish",
    description: "Experience the rich flavor of tradition with our sun-dried fish! Handcrafted with care, each bite tells a story of culinary heritage.",
    price: 900,
    image: sundriedFishImage,
    category: "fresh",
    inStock: true,
    weight: "250g-500g",
    features: ["Traditional method", "Long shelf life", "Authentic taste"]
  },
  
  // Prepared Fish Specialties
  {
    id: "fish-sausages",
    name: "Fish Sausages",
    description: "Artisan fish sausages – a culinary masterpiece where locally sourced fish meets perfectly seasoned, flaky pastry. Sustainable. Delicious. Unforgettable.",
    price: 600,
    image: fishSausagesImage,
    category: "prepared",
    inStock: true,
    weight: "Pack of 6",
    features: ["Artisan crafted", "Locally sourced", "Ready to cook"]
  },
  {
    id: "fish-burgers",
    name: "Fish Burger Patties",
    description: "Ocean-inspired fish burger patties – a gourmet experience that transforms fresh, locally caught fish into mouthwatering culinary delight.",
    price: 500,
    image: fishBurgersImage,
    category: "prepared",
    inStock: true,
    weight: "Pack of 4",
    features: ["Gourmet quality", "High protein", "Ready to cook"]
  }
];