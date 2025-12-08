import React from 'react';

interface ActionButtonProps {
  label: string;
  icon: React.ReactNode;
  primary?: boolean;
}

export default function ActionButton({ label, icon, primary = false }: ActionButtonProps) {
  return (
    <button className="flex flex-col items-center gap-2 group">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
          primary
            ? 'bg-primary hover:bg-primary/90'
            : 'bg-surface-2 hover:bg-surface-3'
        } group-hover:scale-105`}
      >
        <div className={primary ? 'text-black' : ''}>
          {icon}
        </div>
      </div>
      <span className="text-text-2 text-sm">{label}</span>
    </button>
  );
}




