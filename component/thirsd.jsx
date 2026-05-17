import React from 'react';

const boxData = [
  {
    id: 1,
    img: "../public/magnet.png", 
    text: "Dhan Aakarshan",
    text2: "Attracts Wealth and new Opportunities",
  },
  {
    id: 2,
    img: "../public/finan.png",
    text: "Financial Stability",
    text2: "Helps In retaining the money you earn",
  },
  {
    id: 3,
    img: "../public/wind.png",
    text: "Positive Energy Flow",
    text2: "Clears negative vibrations from home",
  },
  {
    id: 4,
    img: "../public/bag.png",
    text: "Business Growth",
    text2: "Removes obstacles in business success",
  },
  {
    id: 5,
    img: "../public/heart.png",
    text: "Peaceful Environment",
    text2: "Bring harmony and peace to the faimily",
  },
  {
    id: 6,
    img: "../public/sun.png",
    text: "Lakshmi Kripa",
    text2: "Activates divine blessings",
  },
];

const thirsd = () => {
  return (
    <div className="min-h-screen bg-red-950 px-4 sm:px-10 md:px-16 lg:px-32 xl:px-48 py-12 flex flex-col items-center justify-center">
      
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 text-yellow-400 tracking-tight">
        Ab Samasya Ka Samadhan Hai...
      </h1>
      
      <div className='p-4 sm:p-6 border border-amber-300/30 mb-10 rounded-2xl md:rounded-3xl bg-[rgb(90,30,11)] text-white w-full max-w-3xl text-center '>
        <p className='text-sm sm:text-base md:text-lg leading-relaxed text-amber-50'>
          Lakshmi Dhan Varsha Yantra ek prachin Vedic energy tool hai jo dhan aur samriddhi ko attract karta hai aur negative ko door karta hai.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {boxData.map((data) => (
          <div 
            key={data.id} 
            className="flex flex-col items-center p-6 bg-red-950 border-amber-400/60 border rounded-2xl text-center"
          >
            <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center p-2.5 shrink-0">
              <img 
                src={data.img} 
                alt={data.text}
                className="object-contain w-full h-full" 
              />
            </div>
            
            <div className="mt-4 flex flex-col items-center">
              <p className="text-base sm:text-lg font-bold text-white tracking-wide">
                {data.text}
              </p>
              <p className="text-sm text-yellow-200/90 font-medium mt-2 max-w-[240px] leading-normal">
                {data.text2}
              </p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default thirsd;