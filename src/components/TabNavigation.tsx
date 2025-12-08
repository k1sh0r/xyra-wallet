import React from 'react';

export default function TabNavigation() {
  return (
    <div className="flex gap-2 px-4 py-2">
      <button className="px-4 py-2 rounded-full bg-primary text-white font-medium text-sm transition-colors">
        Tokens
      </button>
      <button className="px-4 py-2 rounded-full bg-surface-2 text-text-2 font-medium text-sm hover:bg-surface-3 transition-colors">
        Collectibles
      </button>
    </div>
  );
}




