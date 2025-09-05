import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  return (
    <div
      className="relative min-h-screen px-4 pt-24 pb-12 text-white bg-center bg-cover sm:px-6 lg:px-8"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1470&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative max-w-4xl p-6 mx-auto bg-yellow-900 shadow-2xl rounded-3xl bg-opacity-20 backdrop-blur-md sm:p-10">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 text-yellow-300 transition-colors duration-300 rounded-lg hover:bg-yellow-800/30"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <h2 className="text-4xl font-extrabold tracking-wide text-center text-yellow-400 drop-shadow-lg">
            <ShoppingBag className="inline-block w-8 h-8 mb-1 mr-2" />
            Your Cart
          </h2>
          
          <div className="w-16"></div> {/* Spacer for centering */}
        </div>

        {cart.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-32 h-32 mx-auto mb-6 opacity-30">
              <ShoppingBag className="w-full h-full text-yellow-300" />
            </div>
            <p className="mb-6 text-2xl font-semibold text-yellow-300">
              Your cart is empty
            </p>
            <p className="mb-8 text-lg italic text-yellow-200">
              Start adding some delicious burgers!
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3 font-semibold text-black transition-transform transform bg-yellow-500 rounded-full shadow-lg hover:bg-yellow-600 hover:scale-105"
            >
              <ShoppingBag className="w-5 h-5" />
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="mb-8 space-y-4">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 transition-colors duration-300 bg-yellow-900 shadow-md bg-opacity-30 rounded-xl hover:bg-yellow-800 hover:bg-opacity-50"
                >
                  {/* Item Image */}
                  {item.img && (
                    <div className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-lg bg-yellow-800/30">
                      <img 
                        src={item.img} 
                        alt={item.title}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  
                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-yellow-100 truncate">
                      {item.title}
                    </h3>
                    <p className="text-sm text-yellow-300">
                      Rs. {item.price.toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleQuantityChange(item.id, (item.quantity || 1) - 1)}
                      className="flex items-center justify-center w-8 h-8 text-yellow-200 transition-colors rounded-full bg-yellow-800/50 hover:bg-yellow-700/70"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    
                    <span className="w-8 text-lg font-semibold text-center text-yellow-100">
                      {item.quantity || 1}
                    </span>
                    
                    <button
                      onClick={() => handleQuantityChange(item.id, (item.quantity || 1) + 1)}
                      className="flex items-center justify-center w-8 h-8 text-yellow-200 transition-colors rounded-full bg-yellow-800/50 hover:bg-yellow-700/70"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Item Total & Remove */}
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-yellow-400 min-w-[80px] text-right">
                      Rs. {(item.price * (item.quantity || 1)).toFixed(2)}
                    </span>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center justify-center w-8 h-8 text-red-300 transition-colors rounded-full bg-red-600/20 hover:bg-red-600/40"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="pt-6 border-t border-yellow-600/50">
              <div className="flex items-center justify-between mb-6">
                <p className="text-xl font-semibold tracking-wide text-yellow-100">
                  Total ({cart.reduce((sum, item) => sum + (item.quantity || 1), 0)} items):
                </p>
                <p className="text-3xl font-extrabold text-yellow-400 drop-shadow-md">
                  Rs. {total.toFixed(2)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/menu"
                  className="flex-1 px-6 py-3 font-semibold text-center text-yellow-400 transition-all duration-300 border-2 border-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black"
                >
                  Continue Shopping
                </Link>
                
                <Link
                  to="/checkout"
                  className="flex-1 px-6 py-3 font-semibold text-center text-black transition-transform duration-300 bg-yellow-500 rounded-full shadow-lg hover:bg-yellow-600 hover:scale-105"
                  aria-label="Proceed to checkout"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}