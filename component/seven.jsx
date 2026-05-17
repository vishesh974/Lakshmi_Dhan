import React from "react";
import { ShoppingCart, CheckCircle, Lock,MessageCircle } from "lucide-react";

const seven = () => {
  return (
    <section className="w-full h-[45vh] bg-red-950 flex flex-col items-center justify-center text-center p-4 relative">
      <h1 className="text-[#eab308] text-3xl md:text-5xl font-serif font-bold mb-8 max-w-3xl leading-snug">
        Aaj hi Lakshmi Kripa ko apne ghar me invite karein
      </h1>

      <button className="border border-amber-400 text-white px-8 py-3 rounded-2xl text-lg font-medium mb-10">
        YES! Order My Yantra Now
      </button>

      <div className="flex flex-wrap justify-center gap-6 text-sm text-[#ffe574]">
        <div className="flex items-center gap-2 bg-[#3f170d] px-4 py-2 rounded-full border border-red-800">
          <ShoppingCart size={18} />
          <span>Cash On Delivery Available</span>
        </div>

        <div className="flex items-center gap-2">
          <CheckCircle size={18} />
          <span>100% Satisfaction</span>
        </div>

        <div className="flex items-center gap-2">
          <Lock size={18} />
          <span>Secure Process</span>
        </div>
      </div>

      <div className="border-2 border-white bg-[#22c55e] p-3 rounded-full shadow-lg absolute bottom-10 right-10">
        <MessageCircle className="text-white "/>
      </div>
    </section>
  );
};

export default seven;
