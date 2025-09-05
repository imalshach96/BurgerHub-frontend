import React from 'react';

export default function OrderSuccess() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-200">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-black transform rotate-12"></div>
        <div className="absolute top-32 right-20 w-24 h-24 rounded-full bg-black transform -rotate-12"></div>
        <div className="absolute bottom-20 left-32 w-40 h-40 rounded-full bg-black transform rotate-45"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 rounded-full bg-black transform -rotate-45"></div>
        
        {/* Burger Icons Pattern */}
        <div className="absolute top-20 left-1/4 text-6xl opacity-20">🍔</div>
        <div className="absolute top-60 right-1/4 text-5xl opacity-15">🍟</div>
        <div className="absolute bottom-32 left-1/3 text-4xl opacity-20">🥤</div>
        <div className="absolute top-40 right-1/3 text-3xl opacity-15">🍕</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-10 w-full max-w-sm sm:max-w-md lg:max-w-lg text-center transform hover:scale-105 transition-all duration-300 my-4 sm:my-6 lg:my-8 max-h-screen overflow-y-auto">
          {/* Success Icon */}
          <div className="mb-4 sm:mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-yellow-400 rounded-full mb-3 sm:mb-4 animate-bounce">
              <div className="text-2xl sm:text-4xl text-black">✅</div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-black mb-3 sm:mb-4 leading-tight">
            Order 
            <span className="text-yellow-500"> Confirmed!</span>
          </h1>

          {/* Success Message */}
          <p className="text-gray-700 text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 lg:mb-8 font-medium px-2">
            🎉 Your delicious meal is being prepared with love and will be delivered fresh to your door!
          </p>

          {/* Order Status Steps */}
          <div className="mb-4 sm:mb-6 lg:mb-8 space-y-2 sm:space-y-3 lg:space-y-4">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-yellow-50 rounded-lg p-2 sm:p-3">
              <div className="text-yellow-500 text-lg sm:text-xl">✅</div>
              <span className="text-black font-semibold text-sm sm:text-base">Order Received</span>
            </div>
            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-yellow-100 rounded-lg p-2 sm:p-3">
              <div className="text-yellow-600 text-lg sm:text-xl">🍳</div>
              <span className="text-black font-medium text-sm sm:text-base">Preparing Your Food</span>
            </div>
            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-gray-100 rounded-lg p-2 sm:p-3">
              <div className="text-gray-500 text-lg sm:text-xl">🚚</div>
              <span className="text-gray-600 text-sm sm:text-base">Out for Delivery</span>
            </div>
          </div>

          {/* Estimated Time */}
          <div className="bg-black rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 lg:mb-8">
            <p className="text-yellow-400 font-bold text-xs sm:text-sm uppercase tracking-wider mb-1">
              Estimated Delivery Time
            </p>
            <p className="text-white text-lg sm:text-xl lg:text-2xl font-black">25-30 minutes</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 sm:space-y-3">
            <button 
              onClick={() => window.location.href = '/'} 
              className="block w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm sm:text-base"
            >
              🏠 Back to Home
            </button>
            <button 
              onClick={() => window.location.href = '/track-order'} 
              className="block w-full bg-black hover:bg-gray-800 text-yellow-400 font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg border-2 border-black text-sm sm:text-base"
            >
              📱 Track Your Order
            </button>
          </div>

          {/* Fun Message */}
          <div className="mt-4 sm:mt-6 lg:mt-8 p-3 sm:p-4 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg">
            <p className="text-black text-xs sm:text-sm font-medium">
              💡 <strong>Pro Tip:</strong> Your food will taste even better because you chose us! 
            </p>
          </div>
        </div>
      </div>

      {/* Floating Food Emojis Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute animate-pulse top-1/4 left-1/6 text-2xl sm:text-3xl lg:text-4xl opacity-30 animate-bounce" style={{animationDelay: '0s'}}>🍔</div>
        <div className="absolute animate-pulse top-3/4 right-1/6 text-xl sm:text-2xl lg:text-3xl opacity-25 animate-bounce" style={{animationDelay: '1s'}}>🍟</div>
        <div className="absolute animate-pulse top-1/2 left-1/12 text-lg sm:text-xl lg:text-2xl opacity-20 animate-bounce" style={{animationDelay: '2s'}}>🥤</div>
        <div className="absolute animate-pulse bottom-1/4 right-1/4 text-3xl sm:text-4xl lg:text-5xl opacity-15 animate-bounce" style={{animationDelay: '0.5s'}}>🍕</div>
      </div>
    </div>
  );
}