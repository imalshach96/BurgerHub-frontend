// src/pages/Home.jsx
import React from 'react';
import burger from '../assets/burger.jpg'; // Fixed typo: was "burgrer"

export default function Home() {
  return (
    <div className="bg-gray-900 text-white relative overflow-hidden min-h-screen">


      {/* Main Content */}
     <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 sm:py-6 lg:p-8">

        {/* Left Side - Geometric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute left-0 top-0 w-full h-full">
            <div
              className="absolute left-0 top-0 w-3/5 h-screen bg-gradient-to-br from-yellow-400 to-orange-500"
              style={{
                clipPath: 'polygon(0 0, 60% 0, 45% 100%, 0 100%)'
              }}
            />
          </div>
        </div>

        {/* ✅ Your content stays inside this Main Content div */}
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          {/* Left Content - Burger Image */}
          <div className="w-full md:w-1/2 relative z-20 mb-12 md:mb-0">
            <div className="relative mx-auto w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
              {/* Burger Image Container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center rounded-full overflow-hidden">
                <img 
                  src={burger}
                  alt="Delicious Burger" 
                  className="w-full h-full object-cover drop-shadow-2xl transition-transform duration-500 ease-in-out hover:scale-105 rounded-full"
                />
                
                {/* Glow Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-2xl animate-pulse -z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/15 to-red-500/15 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>

            {/* Floating Food Emojis */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-8 left-8 text-2xl animate-bounce" style={{animationDelay: '0s'}}>🍟</div>
              <div className="absolute top-16 right-12 text-xl animate-bounce" style={{animationDelay: '0.5s'}}>🥤</div>
              <div className="absolute bottom-12 left-16 text-lg animate-bounce" style={{animationDelay: '1s'}}>🍕</div>
              <div className="absolute bottom-8 right-8 text-2xl animate-bounce" style={{animationDelay: '1.5s'}}>🌮</div>
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full md:w-1/2 pl-0 md:pl-12 relative z-20">
            <div className="max-w-lg mx-auto md:mx-0">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
                ENJOY
                <br />
                <span className="text-yellow-500">DELICIOUS</span>
                <br />
                FAST FOOD
              </h1>
              <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">
                Experience the easiest way to order delicious food from local restaurants right to your doorstep. 
                Whether you're craving gourmet burgers, fresh salads, or classic comfort food, we bring a wide variety of options to your fingertips with just a few taps.
                Enjoy seamless ordering, real-time tracking, and fast delivery — all designed to satisfy your hunger quickly and effortlessly.
              </p>
              
              {/* Order Now Button */}
              <button
                onClick={() => window.location.href = '/menu'}
                className="bg-transparent border-2 border-yellow-500 text-yellow-500 px-8 py-3 rounded-full text-lg font-medium hover:bg-yellow-500 hover:text-black transition-all duration-300 transform hover:scale-105 inline-block cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div> {/* ✅ This closes Main Content properly */}

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-32 h-32 border border-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-1/4 w-48 h-48 border border-white rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 right-12 w-24 h-24 border border-white rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Additional Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-1/6 text-4xl animate-pulse" style={{animationDelay: '0s'}}>🍔</div>
        <div className="absolute top-3/4 right-1/6 text-3xl animate-pulse" style={{animationDelay: '1s'}}>🍟</div>
        <div className="absolute bottom-1/4 left-1/3 text-2xl animate-pulse" style={{animationDelay: '2s'}}>🥤</div>
        <div className="absolute top-1/3 right-1/4 text-5xl animate-pulse" style={{animationDelay: '0.5s'}}>🍕</div>
      </div>
    </div>
  );
}
