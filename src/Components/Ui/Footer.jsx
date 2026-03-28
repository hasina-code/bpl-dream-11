import React from 'react';
import footerLogoImg from "../../assets/logo-footer.png"; 

const Footer = () => {
  return (
    <footer className="bg-[#06091A] text-white pt-64 pb-10">
      <div className="container mx-auto px-6">
        
               
        <div className="flex justify-center mb-16">
          <img src={footerLogoImg} alt="Footer Logo" className="w-32 h-auto" />
        </div>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left border-b border-gray-800 pb-16">
          
          {/*  About Us */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">About Us</h3>
            <p className="text-gray-400 leading-relaxed max-w-xs mx-auto md:mx-0">
              We are a passionate team dedicated to providing the best cricket team management services to our fans.
            </p>
          </div>

          {/*  Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Quick Links</h3>
            <ul className="text-gray-400 space-y-3">
              <li className="hover:text-[#E7FE29] cursor-pointer transition-colors duration-300">Home</li>
              <li className="hover:text-[#E7FE29] cursor-pointer transition-colors duration-300">Services</li>
              <li className="hover:text-[#E7FE29] cursor-pointer transition-colors duration-300">About</li>
              <li className="hover:text-[#E7FE29] cursor-pointer transition-colors duration-300">Contact</li>
            </ul>
          </div>

          {/* Subscribe */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Subscribe</h3>
            <p className="text-gray-400">Subscribe to our newsletter for the latest updates.</p>
            <div className="flex flex-col sm:flex-row mt-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="input input-bordered rounded-r-none w-full bg-white text-black h-12 border-none focus:outline-none" 
              />
              <button className="btn bg-gradient-to-r from-pink-400 to-yellow-500 border-none rounded-l-none text-black font-bold h-12 px-6">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Copyright Section */}
        <div className="mt-10 text-center text-gray-500">
          <p>©2024 Your Company All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;