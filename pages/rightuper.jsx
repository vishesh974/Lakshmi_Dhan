import React from "react";
import { FaRupeeSign } from "react-icons/fa";
import { House, CircleCheckBig } from 'lucide-react';

function rightuper() {
  return (
    <div className="w-full m-0 lg:max-w-md xl:max-w-lg">
      <div className="bg-[rgb(50,_13,_4)] w-full pt-10 p-6 sm:p-10 rounded-2xl border border-amber-400 shadow-2xl">
        
       
        <div className="bg-amber-600 p-1 rounded-2xl border border-amber-400 animate-[blink_1.5s_ease-in-out_infinite] shadow-lg relative aspect-[4/3] overflow-hidden">
          <img
            className="rounded-xl object-cover w-full h-full"
            src="https://storage.googleapis.com/banani-generated-images/generated-images/16502db9-b340-4a11-9bd0-0907a26929f4.jpg"
            alt="Lakshmi Dhan Varsha Yantra"
          />
          
     
          <div className="absolute top-3 right-3 border border-amber-400 bg-red-900 text-amber-50 px-3 py-1.5 font-bold flex justify-center items-center rounded-xl shadow-md text-xs sm:text-sm">
           <h1 className="flex justify-center items-center gap-1.5">
             <House size={18} className="bg-green-700 rounded-full p-0.5 text-white" /> Vastu Approved
           </h1>
          </div>
          
     
          <div className="absolute bottom-3 left-3 border border-amber-400 bg-red-900 text-amber-400 font-bold px-3 py-1.5 flex justify-center items-center rounded-xl shadow-md text-xs sm:text-sm">
            <h1 className="flex justify-center items-center gap-1.5">
              <CircleCheckBig size={16} />Energized
            </h1>
          </div>

   
          <style>{`
            @keyframes blink {
              0%, 100% { border-color: rgba(171, 114, 4, 1); box-shadow: 0 0 15px rgba(171, 114, 4, 0.5); }
              50% { border-color: transparent; box-shadow: 0 0 0px rgba(171, 114, 4, 0); }
            }
          `}</style>
        </div>

     
        <div className="flex flex-col justify-center items-center gap-3 mt-6 text-center">
          <h2 className="text-yellow-400 font-medium text-lg">
            Aaj Special Price Par Available
          </h2>
          
     
          <div className="flex justify-center items-center gap-2">
            <div className="flex justify-center items-center text-red-600 line-through text-lg font-semibold">
              <FaRupeeSign className="text-sm" />
              <h3>1999</h3>
            </div>
            
            <div className="flex justify-center items-center text-3xl sm:text-4xl font-extrabold text-white gap-0.5">
              <FaRupeeSign />
              <h1>499 Only</h1>
            </div>
          </div>
          
 
          <h4 className="text-amber-200 text-xs tracking-widest font-semibold mt-2">OFFER ENDS IN:</h4>
          <div className="flex gap-2 text-amber-50 text-xl sm:text-2xl font-mono items-center">
            <h3 className="bg-stone-800 text-amber-50 px-3 py-1.5 rounded-lg shadow-inner">05</h3> 
            <span className="text-amber-400 animate-pulse">:</span>
            <h3 className="bg-stone-800 text-amber-50 px-3 py-1.5 rounded-lg shadow-inner">45</h3> 
            <span className="text-amber-400 animate-pulse">:</span>
            <h3 className="bg-stone-800 text-amber-50 px-3 py-1.5 rounded-lg shadow-inner">30</h3>
          </div>
        </div>

      </div>
    </div>
  );
}

export default rightuper;