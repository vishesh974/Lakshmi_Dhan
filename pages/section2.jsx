import React from 'react';
import { CircleAlert } from 'lucide-react';

export default function IssuesGrid(props) {
  return (
    <div className="w-full flex items-center justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-1  w-full">
        {props.user.map((item) => (
          <div
            key={item.id}
            className="bg-red-950 shadow-lg rounded-2xl md:rounded-3xl border border-red-500 p-4 flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
          >
         
            <span className="text-red-600 font-bold shrink-0">
              <CircleAlert size={24} />
            </span>
         
            <p className="text-white text-sm sm:text-base font-medium p-1 leading-normal w-full">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}