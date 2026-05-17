import React from 'react'
import Leftuper from '../pages/leftuper'
import Rightuper from '../pages/rightuper'
import { Sparkles } from 'lucide-react';

function upperpage() {
  return (
    <div className="min-h-screen w-full flex flex-col">
        <div className='bg-yellow-400 justify-center items-center flex gap-2 p-2 text-center'>
          <Sparkles size={15} className="shrink-0"/>
          <h1 className='font-bold text-red-950 text-sm sm:text-base'>Limited Time Offer- Ajj Special Price Pr Available</h1>
          <Sparkles size={15} className="shrink-0"/>
        </div>
        
        <div className='flex w-full flex-col lg:flex-row bg-red-950 gap-10 lg:gap-6 xl:gap-14 justify-center items-center p-6 sm:p-10 md:p-14 grow'>
            <div className="w-full lg:w-1/2 flex justify-center">
                <Leftuper />
            </div>
            <div className="w-full lg:w-1/2 flex justify-center">
                <Rightuper />
            </div>
        </div>
    </div>
  )
}

export default upperpage