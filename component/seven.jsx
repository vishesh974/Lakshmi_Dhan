import React from "react";
import { ShoppingCart, CheckCircle, Lock, MessageCircle } from "lucide-react";

const seven = () => {
  return (
    <section className="w-full min-h-[40vh] md:h-[40vh] bg-red-950 flex flex-col items-center justify-center text-center p-6 pb-15 sm:p-10 relative overflow-hidden">
      
      <h1 className="text-[#eab308] text-2xl sm:text-3xl md:text-5xl font-serif font-bold mb-8 max-w-3xl leading-snug px-2">
        Aaj hi Lakshmi Kripa ko apne ghar me invite karein
      </h1>

      <button className="w-full max-w-xs sm:w-auto bg-amber-400 text-red-950 border border-amber-400 px-5 py-4 sm:py-1 rounded-2xl text-lg font-bold mb-10">
        YES! Order My Yantra Now
      </button>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 text-sm text-[#ffe574] w-full max-w-2xl mb-4">
        <div className="flex items-center gap-2 bg-[#3f170d] px-4 py-2 rounded-full border border-red-800 w-full sm:w-auto justify-center sm:justify-start">
          <ShoppingCart size={18} className="shrink-0" />
          <span className="font-medium">Cash On Delivery Available</span>
        </div>

        <div className="flex items-center gap-2 justify-center">
          <CheckCircle size={18} className="shrink-0" />
          <span>100% Satisfaction</span>
        </div>

        <div className="flex items-center gap-2 justify-center">
          <Lock size={18} className="shrink-0" />
          <span>Secure Process</span>
        </div>
      </div>

      <div className="border-2 border-white bg-[#22c55e] p-3 rounded-full shadow-2xl absolute bottom-6 right-4 sm:bottom-10 sm:right-10 ">
        <MessageCircle className="text-white" size={24} fill="currentColor" />
      </div>
      
    </section>
  );
};

export default seven;