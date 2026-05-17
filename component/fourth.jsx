import React from "react";

const boxData = [
  {
    id: 1,
    text: "Devlivery",
    text2: "Energised Yantra aapko securely deliver hota hai",
  },
  {
    id: 2,
    text: "Placement",
    text2: "Aap ise ghar ya office me sahi disha me sthapit karte ho",
  },
  {
    id: 3,
    text: "Activation",
    text2: "Positive vibrations and energy field activate hote hain",
  },
  {
    id: 4,
    text: "Results",
    text2: "Gradually dhan aur navin opportunities badhne lagti hain",
  },
];

function fourth() {
  return (
    <div className="min-h-full p-6 sm:p-10 w-full bg-[rgb(55,15,5)] flex flex-col justify-center items-center gap-10">
      <div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-yellow-400 mt-5 tracking-tight">
          Ye Kaise Kam Karta Hai
        </h1>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl px-2">
        {boxData.map((data) => (
          <div key={data.id} className="flex flex-col justify-center items-center group">
            <div className="text-yellow-400 text-xl sm:text-2xl font-bold bg-red-950 rounded-full border-4 border-yellow-400 w-14 h-14 flex items-center justify-center mb-[-28px] z-10 ">
              {data.id}
            </div>
            
            <div className="border flex flex-col justify-center items-center rounded-3xl border-orange-800 bg-[rgb(45,12,4)] p-6 pt-10 w-full aspect-[5/1] sm:h-52 ">
              <h2 className="text-yellow-400 text-xl sm:text-2xl font-bold mb-2 text-center">
                {data.text}
              </h2>
              <p className="text-sm sm:text-base font-medium text-yellow-100/90 text-center leading-relaxed mt-2">
                {data.text2}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default fourth;