import React from 'react'
import { Flame } from 'lucide-react';

function leftuper() {
  return (
    <div className='w-full m-0 pt-4 md:pt-10 text-center lg:text-left flex flex-col items-center lg:items-start'>
      
        <div className='flex mb-6 justify-center lg:justify-start w-full'>
          <h1 className='bg-[rgb(104,_57,_10)] justify-center flex items-center gap-2 px-4 py-1.5 rounded-full border font-bold text-amber-300 border-yellow-400 text-sm sm:text-base' >
            <Flame size={18} className="text-amber-400" />1000+ Happy Users
          </h1>
        </div>

      
        <h1 className='font-extrabold text-yellow-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-4'>
          Ghar Me Dhan Ki Aamad Badhane Ka Shaktishaali Upay
        </h1>
        <h2 className='font-extrabold text-2xl sm:text-3xl text-amber-50 mb-6' > 
          Lakshmi Dhan Varsha Yantra
        </h2>
        <h3 className='font-normal text-amber-300 text-xl sm:text-2xl max-w-xl italic' >
          "Is Pavitra Yantra ko sthapit karte hi samriddhi aur Positive energy ka flow badhta hai"
        </h3>

     
        <div className='bg-amber-500 w-full mt-6 mb-6 h-0.5 opacity-80'></div>

        <h3 className='text-amber-200 text-base sm:text-lg max-w-xl font-light leading-relaxed'>
          Vedic vidhi se siddh aur energised Yantra jo aapke ghar aur business me Lakshmi kripa ko attract krne ke liye bana hai.
        </h3>

  
        <div className='rounded-2xl border-yellow-400 border-2 w-full max-w-sm p-4 text-center mt-8 cursor-pointer hover:scale-105 transition-transform duration-300 shadow-xl bg-[rgb(70,20,10)]'>
            <h2 className='text-amber-50 font-bold text-xl mb-1'>Yes! Mujhe Lakshmi Yantra Chahiye</h2>
            <h3 className='text-amber-100 text-xs tracking-wider uppercase font-semibold'>Cash On Delivery Available</h3>
        </div>
    </div>
  )
}

export default leftuper