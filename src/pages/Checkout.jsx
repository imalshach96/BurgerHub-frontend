import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import bc3 from '../assets/bc3.jpg';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const handlePlaceOrder = () => {
    if (!name || !address || !phone) {
      alert('Please fill all fields.');
      return;
    }
    clearCart();
    navigate('/order-success');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12 relative"
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundImage: `url(${bc3})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      aria-label="Checkout Page Background"
    >
      {/* Reduced opacity black overlay for vivid background */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      {/* Form container */}
      <div className="relative bg-black bg-opacity-60 backdrop-blur-md rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-10 text-white z-10
                      sm:max-w-lg
                      ">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-yellow-400 mb-6 sm:mb-8 text-center drop-shadow-md">
          Checkout
        </h2>

        <form
          onSubmit={e => {
            e.preventDefault();
            handlePlaceOrder();
          }}
          className="space-y-5 sm:space-y-6"
          aria-label="Checkout form"
        >
          <div>
            <label
              htmlFor="name"
              className="block mb-1 text-yellow-300 font-semibold text-sm sm:text-base"
            >
              Your Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border border-yellow-400 rounded-lg px-3 py-2 sm:px-4 sm:py-3 placeholder-yellow-300 bg-black bg-opacity-50
                         focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:border-yellow-500 transition text-white text-sm sm:text-base"
              required
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="block mb-1 text-yellow-300 font-semibold text-sm sm:text-base"
            >
              Delivery Address
            </label>
            <textarea
              id="address"
              placeholder="123 Main Street, City, Country"
              value={address}
              onChange={e => setAddress(e.target.value)}
              rows={3}
              className="w-full border border-yellow-400 rounded-lg px-3 py-2 sm:px-4 sm:py-3 placeholder-yellow-300 resize-none bg-black bg-opacity-50
                         focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:border-yellow-500 transition text-white text-sm sm:text-base"
              required
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block mb-1 text-yellow-300 font-semibold text-sm sm:text-base"
            >
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+94 77 123 4567"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full border border-yellow-400 rounded-lg px-3 py-2 sm:px-4 sm:py-3 placeholder-yellow-300 bg-black bg-opacity-50
                         focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:border-yellow-500 transition text-white text-sm sm:text-base"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-full shadow-lg
                       transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-400 text-sm sm:text-base"
            aria-label="Place order"
          >
            Place Order
          </button>
        </form>

        {cart.length === 0 && (
          <p className="mt-6 text-center text-yellow-300 italic text-sm sm:text-base">
            Your cart is empty. Please add items before checking out.
          </p>
        )}
      </div>
    </div>
  );
}
