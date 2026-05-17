import React from 'react';
import { Banana } from 'lucide-react';

function RefreshPage() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col justify-center items-center gap-4 select-none">
      <div className="animate-spin text-yellow-400 drop-shadow-sm">
        <Banana size={64} fill="currentColor" />
      </div>
      
      <h2 className="text-stone-600 text-lg font-medium tracking-wide animate-pulse">
        Refreshing...
      </h2>
    </div>
  );
}

export default RefreshPage;