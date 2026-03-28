import React from 'react';

const Newsletter = () => {
  return (
    <div className="container mx-auto px-4 relative z-20 -mb-36">
      
      <div className="bg-white/20 p-4 rounded-3xl border border-white/50 backdrop-blur-sm shadow-sm">
       
        <div className="bg-white bg-gradient-to-tr from-blue-50 via-white to-orange-50 rounded-2xl py-16 px-6 text-center border border-gray-100 shadow-inner">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            Subscribe to our Newsletter
          </h2>
          
          <p className="text-gray-500 mb-8 text-lg font-medium">
            Get the latest updates and news right in your inbox!
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input input-bordered w-full sm:flex-1 h-14 rounded-xl text-black border-gray-300 focus:outline-none" 
            />
            <button className="btn h-14 px-8 bg-gradient-to-r from-pink-400 to-yellow-500 border-none text-black font-bold text-lg rounded-xl hover:scale-105 transition-transform">
              Subscribe
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Newsletter;