// app/page.tsx  (or src/app/page.tsx)
"use client";

import { useState } from "react";
import ProductCard from "@/components/utils/cards"; // Ensure this path matches where you saved the card

export default function Home() {
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Audio", "Wearables", "Computer", "Mobile", "Photography", "Gaming"];

  const toggleWishlist = (productId: number) => {
    setWishlistIds((prev) => 
      prev.includes(productId) 
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1679533662345-b321cf2d8792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBibGFja3xlbnwxfHx8fDE3NzY0MTI0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation.",
      rating: 4.5,
      reviews: 248,
      price: 299.99,
      badgeText: "Audio",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1645802106095-765b7e86f5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBrZXlib2FyZCUyMHJnYnxlbnwxfHx8fDE3NzYzMDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mechanical Keyboard",
      description: "RGB mechanical keyboard with tactile switches for typing.",
      rating: 4.8,
      reviews: 156,
      price: 149.50,
      badgeText: "New",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1649704394792-9cd6a3995cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25pdG9yJTIwZGlzcGxheSUyMHNjcmVlbnxlbnwxfHx8fDE3NzY0MTY0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gaming Mouse",
      description: "Ultra-lightweight gaming mouse with precision sensor.",
      rating: 4.3,
      reviews: 89,
      price: 79.99,
      badgeText: "Sale",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1646719223599-9864b351e242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwZGV2aWNlfGVufDF8fHx8MTc3NjM2NjAyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "4K Monitor",
      description: "27-inch 4K UHD monitor with vibrant color accuracy.",
      rating: 4.7,
      reviews: 412,
      price: 399.00,
      badgeText: "", 
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1675319245480-215961c129f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzc2Mzg0ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "USB-C Hub",
      description: "7-in-1 multi-port adapter for modern laptops.",
      rating: 4.1,
      reviews: 67,
      price: 45.00,
      badgeText: "Accessory",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1679533662345-b321cf2d8792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBibGFja3xlbnwxfHx8fDE3NzY0MTI0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation.",
      rating: 4.5,
      reviews: 248,
      price: 299.99,
      badgeText: "Audio",
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1645802106095-765b7e86f5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBrZXlib2FyZCUyMHJnYnxlbnwxfHx8fDE3NzYzMDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mechanical Keyboard",
      description: "RGB mechanical keyboard with tactile switches for typing.",
      rating: 4.8,
      reviews: 156,
      price: 149.50,
      badgeText: "New",
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1649704394792-9cd6a3995cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25pdG9yJTIwZGlzcGxheSUyMHNjcmVlbnxlbnwxfHx8fDE3NzY0MTY0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gaming Mouse",
      description: "Ultra-lightweight gaming mouse with precision sensor.",
      rating: 4.3,
      reviews: 89,
      price: 79.99,
      badgeText: "Sale",
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1646719223599-9864b351e242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwZGV2aWNlfGVufDF8fHx8MTc3NjM2NjAyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "4K Monitor",
      description: "27-inch 4K UHD monitor with vibrant color accuracy.",
      rating: 4.7,
      reviews: 412,
      price: 399.00,
      badgeText: "", 
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1675319245480-215961c129f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzc2Mzg0ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "USB-C Hub",
      description: "7-in-1 multi-port adapter for modern laptops.",
      rating: 4.1,
      reviews: 67,
      price: 45.00,
      badgeText: "Accessory",
    },
    {
      id: 11,
      image: "https://images.unsplash.com/photo-1679533662345-b321cf2d8792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBibGFja3xlbnwxfHx8fDE3NzY0MTI0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation.",
      rating: 4.5,
      reviews: 248,
      price: 299.99,
      badgeText: "Audio",
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1645802106095-765b7e86f5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBrZXlib2FyZCUyMHJnYnxlbnwxfHx8fDE3NzYzMDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mechanical Keyboard",
      description: "RGB mechanical keyboard with tactile switches for typing.",
      rating: 4.8,
      reviews: 156,
      price: 149.50,
      badgeText: "New",
    },
    {
      id: 13,
      image: "https://images.unsplash.com/photo-1649704394792-9cd6a3995cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25pdG9yJTIwZGlzcGxheSUyMHNjcmVlbnxlbnwxfHx8fDE3NzY0MTY0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gaming Mouse",
      description: "Ultra-lightweight gaming mouse with precision sensor.",
      rating: 4.3,
      reviews: 89,
      price: 79.99,
      badgeText: "Sale",
    },
    {
      id: 14,
      image: "https://images.unsplash.com/photo-1646719223599-9864b351e242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwZGV2aWNlfGVufDF8fHx8MTc3NjM2NjAyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "4K Monitor",
      description: "27-inch 4K UHD monitor with vibrant color accuracy.",
      rating: 4.7,
      reviews: 412,
      price: 399.00,
      badgeText: "", 
    },
    {
      id: 15,
      image: "https://images.unsplash.com/photo-1675319245480-215961c129f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzc2Mzg0ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "USB-C Hub",
      description: "7-in-1 multi-port adapter for modern laptops.",
      rating: 4.1,
      reviews: 67,
      price: 45.00,
      badgeText: "Accessory",
    },
    {
      id: 16,
      image: "https://images.unsplash.com/photo-1679533662345-b321cf2d8792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBibGFja3xlbnwxfHx8fDE3NzY0MTI0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation.",
      rating: 4.5,
      reviews: 248,
      price: 299.99,
      badgeText: "Audio",
    },
    {
      id: 17,
      image: "https://images.unsplash.com/photo-1645802106095-765b7e86f5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBrZXlib2FyZCUyMHJnYnxlbnwxfHx8fDE3NzYzMDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mechanical Keyboard",
      description: "RGB mechanical keyboard with tactile switches for typing.",
      rating: 4.8,
      reviews: 156,
      price: 149.50,
      badgeText: "New",
    },
    {
      id: 18,
      image: "https://images.unsplash.com/photo-1649704394792-9cd6a3995cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25pdG9yJTIwZGlzcGxheSUyMHNjcmVlbnxlbnwxfHx8fDE3NzY0MTY0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gaming Mouse",
      description: "Ultra-lightweight gaming mouse with precision sensor.",
      rating: 4.3,
      reviews: 89,
      price: 79.99,
      badgeText: "Sale",
    },
    {
      id: 19,
      image: "https://images.unsplash.com/photo-1646719223599-9864b351e242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwZGV2aWNlfGVufDF8fHx8MTc3NjM2NjAyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "4K Monitor",
      description: "27-inch 4K UHD monitor with vibrant color accuracy.",
      rating: 4.7,
      reviews: 412,
      price: 399.00,
      badgeText: "", 
    },
    {
      id: 20,
      image: "https://images.unsplash.com/photo-1675319245480-215961c129f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzc2Mzg0ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "USB-C Hub",
      description: "7-in-1 multi-port adapter for modern laptops.",
      rating: 4.1,
      reviews: 67,
      price: 45.00,
      badgeText: "Accessory",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white px-8 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
        
        {/* Left: TechStore Logo */}
        <div className="flex items-center gap-2 text-black cursor-pointer">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
          <span className="text-2xl font-black tracking-tighter">TechStore</span>
        </div>

        {/* Center: Links */}
        <div className="hidden md:flex gap-8 text-sm font-bold text-gray-600">
          <a href="#" className="text-black transition-colors">Home</a>
          <a href="#" className="hover:text-black transition-colors">Products</a>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          {/* Heart / Wishlist Icon */}
          <button className="relative p-2 text-gray-600 hover:text-black transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            {/* Interactive Wishlist Badge */}
            {wishlistIds.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistIds.length}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button className="relative p-2 text-gray-600 hover:text-black transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </nav>

      <main className="p-8">
      <div className="max-w-[1600px] mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Welcome to Our Store</h1>
        
        {/* Filter Section */}
        <div className="flex flex-col mb-8 gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Our Products</h2>
          
          <div className="flex flex-wrap justify-start gap-2 w-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-black text-white border border-black"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-black hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              description={product.description}
              rating={product.rating}
              reviews={product.reviews}
              price={product.price}
              badgeText={product.badgeText}
              isWishlisted={wishlistIds.includes(product.id)} 
              onToggleWishlist={() => toggleWishlist(product.id)} 
              onAddToCart={() => alert(`Added ${product.title} to cart!`)}
            />
          ))}
        </div>
      </div>
      </main>
    </div>
  );
}