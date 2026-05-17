import React from 'react'
import IssuesGrid from '../pages/section2'

const issues = [
  { id: 1, text: "Paisa aata hai par tikta nahi" },
  { id: 2, text: "Ghar me financial stress rehta hai" },
  { id: 3, text: "Mehnat ke baad bhi income stable nahi hoti" },
  { id: 4, text: "Business me growth ruk gayi hai" },
  { id: 5, text: "Negative energy ka asar mehsoos hota hai" },
  { id: 6, text: "Karz ki samasya badhti ja rahi hai" },
];

function second() {
  return (
    <div className='min-h-full p-6 sm:p-10 md:p-16 w-full bg-[rgb(55,15,5)] flex flex-col justify-center items-center gap-10 md:gap-14'>

      <div className='text-center max-w-3xl'>
        <h1 className='font-extrabold text-2xl sm:text-3xl md:text-4xl text-amber-400 tracking-tight'>
          Kya Aap In Samasyaon Se Pareshan Hai?
        </h1>
      </div>
      

      <div className='w-full max-w-6xl'>
        <IssuesGrid user={issues} />
      </div>
      

      <div className="max-w-2xl w-full px-4">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-amber-200 flex items-center justify-center text-left leading-relaxed">
          <span className="text-yellow-500 mr-4 text-4xl sm:text-5xl md:text-6xl font-light select-none">|</span>
          "Ye sab Lakshmi urja ka blockage ki nishani ho sakta hai..."
        </h1>
      </div>
    </div>
  )
}

export default second