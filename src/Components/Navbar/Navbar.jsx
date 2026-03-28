import React, { useState } from 'react';
import dollarImg from "../../assets/dollar 1 (1).png"
import logoImg from "../../assets/logo.png"

const Navbar = ({ coin }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar bg-base-100 shadow-sm container mx-auto backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between relative">
        
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        <div className="flex-1 md:flex-none ml-4 md:ml-0">
          <img src={logoImg} alt="Logo" className="w-12 md:w-16 h-auto cursor-pointer" />
        </div>

        <div className="hidden md:flex flex-1 justify-end mr-10">
          <ul className="flex items-center gap-8 text-gray-600 font-semibold text-lg">
            <li className="hover:text-pink-500 transition-all cursor-pointer"><a href="/">Home</a></li>
            <li className="hover:text-pink-500 transition-all cursor-pointer"><a href="/fixture">Fixture</a></li>
            <li className="hover:text-pink-500 transition-all cursor-pointer"><a href="/teams">Teams</a></li>
            <li className="hover:text-pink-500 transition-all cursor-pointer"><a href="/schedules">Schedules</a></li>
          </ul>
        </div>

        <div className="flex-none">
          <div className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-xl font-bold text-base md:text-xl bg-white shadow-sm">
            <span className="text-gray-800">{coin.toLocaleString()} Coins</span>
            <img src={dollarImg} alt="Coin" className="w-5 h-5 md:w-6 md:w-6" />
          </div>
        </div>

      
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-5 md:hidden animate-fade-in">
            <ul className="flex flex-col gap-4 text-gray-600 font-bold">
              <li onClick={() => setIsOpen(false)} className="hover:text-pink-500"><a href="/">Home</a></li>
              <li onClick={() => setIsOpen(false)} className="hover:text-pink-500"><a href="/fixture">Fixture</a></li>
              <li onClick={() => setIsOpen(false)} className="hover:text-pink-500"><a href="/teams">Teams</a></li>
              <li onClick={() => setIsOpen(false)} className="hover:text-pink-500"><a href="/schedules">Schedules</a></li>
            </ul>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;


