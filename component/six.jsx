import React from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Kaise use kare?",
    answer:
      "Bahut simple hai. Aapko ek placement guide milegi jisme sab clear bataya gaya hai. Bas use follow karein.",
  },
  {
    question: "Kitne din me effect dikhega?",
    answer:
      "Har kisi ki energy alag hoti hai, but gradual positive changes jaldi mehsoos hone lagte hain (usually 21-40 days).",
  },
  {
    question: "Kya ye safe hai?",
    answer:
      "Haan, ye puri tarah se positive Vedic energy par aadharit hai aur iska koi negative side effect nahi hai.",
  },
  {
    question: "Cash on Delivery available hai?",
    answer:
      "Ji haan, Cash on Delivery (COD) ki suvidha uplabdh hai pure India mein.",
  },
];
const six = () => {
  return (
    <section className="w-full min-h-[50vh] bg-[#2b0a05] py-12 px-4 flex flex-col items-center justify-center font-sans">
      <h2 className="text-[#facc15] text-3xl md:text-4xl font-bold mb-10 text-center">
        Sawal Jawab (FAQ)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[#3d1a14] border border-[#4d2a24] p-6 rounded-2xl shadow-lg"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-[#facc15] text-lg font-semibold leading-tight">
                {faq.question}
              </h3>
              <ChevronDown className="text-[#facc15] w-5 h-5 shrink-0 mt-1 opacity-70" />
            </div>
            <p className="text-yellow-200 text-sm leading-relaxed opacity-90">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default six;
