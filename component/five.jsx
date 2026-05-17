import React from "react";
import Comments from "../pages/comments";
import { Sun, FileText, Compass, Music, Zap } from "lucide-react";

const boxData = [
  {
    id: 1,
    img: "",
    text2: '"Yantra lene ke baad mere business me bahut improvement aaya hai. Ghar me shanti rehti hai aur financial stress kam hua hai. Highly recommended to everyone facing obstacles."',
  },
  {
    id: 2,
    img: "",
    text2: '"Yantra lene ke baad mere business me bahut improvement aaya hai. Ghar me shanti rehti hai aur financial stress kam hua hai. Highly recommended to everyone facing obstacles."',
  },
  {
    id: 3,
    img: "",
    text2: '"Yantra lene ke baad mere business me bahut improvement aaya hai. Ghar me shanti rehti hai aur financial stress kam hua hai. Highly recommended to everyone facing obstacles."',
  },
];

const items = [
  {
    icon: <Sun size={20} className="text-yellow-500" />,
    text: "Energised Lakshmi Dhan Varsha Yantra",
    isBonus: false,
  },
  {
    icon: <FileText size={20} className="text-yellow-500" />,
    text: "Detailed Installation Guide PDF",
    isBonus: false,
  },
  {
    icon: <Compass size={20} className="text-yellow-500" />,
    text: "Vastu Placement Direction Guide",
    isBonus: false,
  },
  {
    icon: <Music size={20} className="text-green-500" />,
    text: "BONUS: Daily Lakshmi Mantra Audio",
    isBonus: true,
  },
  {
    icon: <Zap size={20} className="text-green-500" />,
    text: "BONUS: 7 Wealth Activation Tips",
    isBonus: true,
  },
];

function five() {
  return (
    <div className="bg-red-950 px-4 sm:px-8 py-16 w-full flex flex-col items-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-yellow-400 tracking-tight">
        Log Kya Keh Rahe Hain
      </h1>
      
      <div className="flex gap-4 justify-center items-center mb-10 text-center flex-wrap">
        <h2 className="text-yellow-200 font-extrabold text-base sm:text-lg">5000+ Happy Users</h2>
        <span className="text-yellow-200 font-extrabold hidden sm:inline">•</span>
        <div className="flex gap-2 items-center">
          <img className="w-5 h-5 object-contain" src="../public/star.png" alt="Star rating" />
          <h2 className="text-yellow-400 font-extrabold text-base sm:text-lg">4.9 Average Rating</h2>
        </div>
      </div>

      <div className="w-full max-w-6xl">
        <Comments user={boxData} />
      </div>

      <div className="w-full max-w-5xl mt-20 px-2">
        <div className="border border-orange-600 rounded-3xl relative p-6 pt-12 sm:p-10 md:p-12 bg-[rgb(45,12,4)] shadow-2xl">
          <div className="absolute left-1/2 -translate-x-1/2 -top-4 bg-amber-400 text-red-800 rounded-full py-1.5 px-6 font-black text-sm md:text-base tracking-wider shadow-md whitespace-nowrap">
            AAJ AAPKO KYA MILEGA
          </div>
          
          <div className="flex flex-col lg:flex-row gap-10 xl:gap-14 items-center justify-between">
            <div className="w-full lg:w-3/5">
              <h1 className="text-white text-2xl md:text-3xl font-bold mb-6 text-center lg:text-left tracking-wide">
                Complete Prosperity Package
              </h1>
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-4 p-4 rounded-xl border  ${
                      item.isBonus 
                        ? "bg-[#2a2d10] border-green-800/50" 
                        : "bg-[#3d1201] border-orange-900/50"
                    }`}
                  >
                    <div className="shrink-0">{item.icon}</div>
                    <span className={`text-base sm:text-lg font-medium ${item.isBonus ? "text-green-400" : "text-orange-100"}`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-2/5 flex justify-center items-center">
              <div className="border border-[#fac30f] rounded-3xl p-6 sm:p-8 w-full max-w-sm text-center bg-[#2D1409] shadow-xl">
                <p className="text-yellow-200 text-xs tracking-widest font-semibold mb-4 uppercase">
                  Limited Stock – Energised
                </p>

                <div className="mb-6">
                  <span className="text-rose-500 line-through text-xl block mb-1 font-semibold">
                    ₹1999
                  </span>
                  <span className="text-[#fcc81d] text-5xl sm:text-6xl font-black tracking-tight">
                    ₹499
                  </span>
                </div>

                <p className="text-yellow-200/90 italic text-sm mb-8 leading-relaxed max-w-[260px] mx-auto">
                  "Ek chhota investment jo aapki financial energy ko badal sakta hai"
                </p>

                <button className="w-full py-4 border border-yellow-400 bg-yellow-400 text-red-950 rounded-xl text-lg sm:text-xl font-bold">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default five;