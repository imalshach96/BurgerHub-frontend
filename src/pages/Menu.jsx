import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Clock, Zap, Check, X } from "lucide-react";
import { useCart } from '../context/CartContext'; // Import useCart hook

// Mock burger images - replace with your actual imports
import burger1 from "../assets/burger1.png";
import burger2 from "../assets/burger2.png";
import burger3 from "../assets/burger3.png";
import burger4 from "../assets/burger4.png";
import burger5 from "../assets/burger5.png";
import burger6 from "../assets/burger6.png";
import burger7 from "../assets/burger7.png";
import burger8 from "../assets/burger8.png";

const menuItems = [
  {
    id: 1,
    title: "Double BBQ Bacon",
    price: 450.0,
    img: burger1,
    category: "Premium",
    description: "Smoky BBQ sauce, crispy bacon, double beef patties, melted cheese.",
    rating: 4.8,
    preparationTime: "12-15 min",
    calories: 680,
    isPopular: true,
  },
  {
    id: 2,
    title: "Fresh Tomato Cheese",
    price: 380.0,
    img: burger2,
    category: "Classic",
    description: "Juicy beef with fresh tomatoes, cheddar cheese, and crisp lettuce.",
    rating: 4.2,
    preparationTime: "10-12 min",
    calories: 520,
  },
  {
    id: 3,
    title: "Mozzarella Cheeseburger",
    price: 400.0,
    img: burger3,
    category: "Signature",
    description: "Classic cheeseburger with rich mozzarella and special sauce.",
    rating: 4.5,
    preparationTime: "8-10 min",
    calories: 580,
  },
  {
    id: 4,
    title: "Chef's Special",
    price: 400.0,
    img: burger4,
    category: "Premium",
    description: "Chef's special blend of flavors with secret spices and toppings.",
    rating: 4.7,
    preparationTime: "15-18 min",
    calories: 650,
    isPopular: true,
  },
  {
    id: 5,
    title: "Garden Veggie Burger",
    price: 380.0,
    img: burger5,
    category: "Healthy",
    description: "Delicious grilled veggie patty with fresh lettuce and tomato.",
    rating: 4.3,
    preparationTime: "8-10 min",
    calories: 420,
  },
  {
    id: 6,
    title: "Burger & Fries Combo",
    price: 450.0,
    img: burger7,
    category: "Combo",
    description: "Burger combo with crispy fries and a refreshing drink.",
    rating: 4.6,
    preparationTime: "12-15 min",
    calories: 750,
  },
  {
    id: 7,
    title: "Classic Combo",
    price: 380.0,
    img: burger6,
    category: "Combo",
    description: "Classic burger served with golden fries, perfect for any time.",
    rating: 4.4,
    preparationTime: "10-12 min",
    calories: 620,
  },
  {
    id: 8,
    title: "Tandoori Chicken Burger",
    price: 380.0,
    img: burger8,
    category: "Signature",
    description: "Spicy Tandoori grilled chicken patty with mint mayo.",
    rating: 4.7,
    preparationTime: "12-14 min",
    calories: 540,
  },
];

// Toast Notification Component
const Toast = ({ message, type, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed z-50 duration-300 top-4 right-4 animate-in slide-in-from-top-2">
      <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border backdrop-blur-sm ${
        type === 'success' 
          ? 'bg-green-50/90 text-green-800 border-green-200' 
          : 'bg-red-50/90 text-red-800 border-red-200'
      }`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {type === 'success' ? (
            <Check className="w-5 h-5 text-white" />
          ) : (
            <X className="w-5 h-5 text-white" />
          )}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-400 transition-colors hover:text-gray-600"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Category colors for professional look
const getCategoryColor = (category) => {
  const colors = {
    Premium: "bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border-amber-200",
    Classic: "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 border-blue-200",
    Signature: "bg-gradient-to-r from-purple-50 to-purple-100 text-purple-800 border-purple-200",
    Healthy: "bg-gradient-to-r from-green-50 to-green-100 text-green-800 border-green-200",
    Combo: "bg-gradient-to-r from-orange-50 to-orange-100 text-orange-800 border-orange-200",
  };
  return colors[category] || "bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 border-gray-200";
};

// Elegant Star Rating Component
const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of 5 stars`}>
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <svg
            key={`full-${i}`}
            className="w-4 h-4 text-amber-400 drop-shadow-sm"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.973a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.047 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.973z" />
          </svg>
        ))}
        {hasHalfStar && (
          <div className="relative">
            <svg className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.973a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.047 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.973z" />
            </svg>
            <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
              <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.973a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.047 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.973z" />
              </svg>
            </div>
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.973a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.047 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.973z" />
          </svg>
        ))}
      </div>
      <span className="ml-1 text-sm font-medium text-slate-600">({rating})</span>
    </div>
  );
};

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addingToCart, setAddingToCart] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "", isVisible: false });
  
  // Use the cart context and navigation hook
  const { cart, addToCart } = useCart();
  const navigate = useNavigate();

  const categories = ["All", ...new Set(menuItems.map(item => item.category))];
  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  // Enhanced handleAddToCart function with immediate navigation
  const handleAddToCart = async (item) => {
    setAddingToCart(item.id);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Add item to cart using context
    addToCart(item);
    showToast(`🍔 ${item.title} successfully added to cart!`, 'success');
    
    // Navigate to cart immediately after adding
    setTimeout(() => {
      setAddingToCart(null);
      navigate('/cart'); // Navigate to cart page
    }, 1000); // Delay to show success animation
  };

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.isVisible} 
        onClose={hideToast} 
      />

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full top-20 left-10 w-72 h-72 bg-amber-500/10 blur-3xl animate-pulse"></div>
          <div className="absolute delay-1000 rounded-full bottom-20 right-10 w-96 h-96 bg-amber-400/5 blur-3xl animate-pulse"></div>
        </div>

        <div className="relative px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-20 lg:py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute rounded-full -inset-4 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 blur-lg opacity-30 animate-pulse"></div>
                <div className="relative p-4 rounded-full bg-amber-500">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.168 18.477 18.582 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
            </div>
            
            <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Gourmet <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Burger</span> Collection
            </h1>
            <p className="max-w-3xl mx-auto mb-8 text-xl leading-relaxed text-slate-300">
              Crafted with premium ingredients and served with passion. 
              Each burger tells a story of flavor and quality that will make your taste buds dance.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">8+</div>
                <div className="text-sm text-slate-400">Signature Burgers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">4.6★</div>
                <div className="text-sm text-slate-400">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">{totalItems}</div>
                <div className="text-sm text-slate-400">In Cart</div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-24 h-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-600"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter with enhanced styling */}
      <div className="sticky top-0 z-40 px-4 py-8 mx-auto border-b max-w-7xl sm:px-6 lg:px-8 bg-white/80 backdrop-blur-md border-slate-200/50">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border-2 transform hover:scale-105 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-slate-900 to-slate-800 text-white border-slate-900 shadow-lg shadow-slate-900/25"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:shadow-md hover:bg-slate-50"
              }`}
            >
              {category}
              {category !== "All" && (
                <span className="ml-2 text-xs opacity-75">
                  ({menuItems.filter(item => item.category === category).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="px-4 pb-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="relative overflow-hidden transition-all duration-500 bg-white border shadow-sm group rounded-3xl hover:shadow-2xl border-slate-100 hover:border-slate-200 hover:-translate-y-2 hover:rotate-1"
            >
              {/* Popular Badge */}
              {item.isPopular && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-pulse">
                  🔥 Popular
                </div>
              )}

              {/* Image Container */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
                <img
                  src={item.img}
                  alt={item.title}
                  className="object-cover object-center w-full h-64 transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Category Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold border-2 backdrop-blur-sm ${getCategoryColor(item.category)}`}>
                  {item.category}
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-slate-800 font-bold px-4 py-2.5 rounded-xl shadow-xl border-2 border-slate-200">
                  <span className="text-lg">Rs. {item.price.toFixed(0)}</span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:opacity-100"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title and Rating */}
                <div className="mb-3">
                  <h3 className="mb-2 text-xl font-bold leading-tight transition-colors text-slate-800 group-hover:text-slate-900">
                    {item.title}
                  </h3>
                  <StarRating rating={item.rating} />
                </div>

                {/* Description */}
                <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-2">
                  {item.description}
                </p>

                {/* Meta Information */}
                <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{item.preparationTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    <span className="font-medium">{item.calories} cal</span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(item)}
                  disabled={addingToCart === item.id}
                  className={`group/btn w-full py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 shadow-sm hover:shadow-lg ${
                    addingToCart === item.id
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white scale-95"
                      : "bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white hover:scale-105 active:scale-95"
                  } focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:cursor-not-allowed`}
                  aria-label={`Add ${item.title} to cart`}
                >
                  {addingToCart === item.id ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                      Adding to Cart...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2 transition-all group-hover/btn:gap-3">
                      <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
                      Add to Cart
                    </span>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="py-16 text-center">
            <div className="w-32 h-32 mx-auto mb-4 opacity-20">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="mb-2 text-xl font-semibold text-slate-400">No burgers found</div>
            <p className="text-slate-500">Try selecting a different category to see our delicious options</p>
          </div>
        )}

        {/* Cart Summary - Click to navigate to cart */}
        {totalItems > 0 && (
          <div className="fixed z-50 bottom-6 right-6">
            <button
              onClick={() => navigate('/cart')}
              className="p-4 text-white transition-all duration-300 border shadow-2xl hover:scale-105 bg-slate-900 rounded-2xl border-slate-700 backdrop-blur-sm hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart className="w-6 h-6" />
                  <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full -top-2 -right-2 bg-amber-500">
                    {totalItems}
                  </span>
                </div>
                <div className="text-sm font-medium">
                  {totalItems} item{totalItems !== 1 ? 's' : ''} in cart
                </div>
              </div>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}