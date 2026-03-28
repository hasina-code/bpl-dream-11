import React from 'react';
import bannerImg from "../../../assets/banner-main.png"; 
import bgGlow from "../../../assets/bg-shadow.png"; 

const Banner = () => {
  return (
    <div className="container mx-auto px-4 mt-8">
      <div 
        className="relative bg-black rounded-3xl overflow-hidden shadow-2xl min-h-[500px]"
      >
     
        <div 
          className="absolute inset-0 z-0 opacity-80" 
          style={{
            backgroundImage: `url(${bgGlow})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>

       
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-8 md:p-16 space-y-6">
          
          <img src={bannerImg} alt="Cricket Board" className="w-48 h-auto mb-2" />

          <div className="max-w-4xl">
            <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-medium">
              Beyond Boundaries Beyond Limits
            </p>
          </div>

        
          <div className="border border-[#E7FE29] p-2 rounded-2xl inline-block mt-4">
            <button 
              className="btn bg-gradient-to-r from-pink-400 to-yellow-500 text-black font-bold px-8 py-3 rounded-xl border-none text-lg transition-all active:scale-95 ]"
            >
              Claim Free Credit
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;


