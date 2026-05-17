import React from "react";

function comments(props) {
  const star = Array(5).fill(0);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full py-6 px-2 justify-items-center">
      {props.user.map((data) => (
        <div
          key={data.id}
          className="flex flex-col h-[320px] relative w-full max-w-md bg-red-950 border-amber-400/60 border rounded-2xl shadow-xl overflow-hidden "
        >
          <div className="flex gap-1 m-5 shrink-0">
            {star.map((_, index) => (
              <img key={index} className="w-4 h-4 object-contain" src="../public/star.png" alt="star" />
            ))}
          </div>

          <div className="px-5 pb-20 overflow-y-auto">
            <p className="text-base sm:text-md font-medium text-yellow-100/90 leading-relaxed italic">
              {data.text2}
            </p>
          </div>

          <div className="flex gap-3 items-center absolute bottom-0 left-0 w-full p-5 from-red-950 via-red-950 ">
            <div className="rounded-full border-orange-600 border-2 shrink-0 overflow-hidden w-12 h-12 bg-stone-800 flex items-center justify-center">
              {data.img ? (
                <img src={data.img} className="object-cover w-full h-full" alt={`Customer ${data.id}`} />
              ) : (
                <div className="text-amber-400 font-bold text-sm uppercase"></div>
              )}
            </div>
            <div className="text-white">
              <h3 className="text-sm font-bold text-yellow-400">
                Happy Customer {data.id}
              </h3>
              <h4 className="text-xs text-yellow-200/70 font-medium">Verified Buyer</h4>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default comments;