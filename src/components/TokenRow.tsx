import React, { useState } from 'react';

interface TokenRowProps {
  name: string;
  symbol: string;
  amount: string;
  value: string;
  change: number;
  iconColor: string;
  logoUrl?: string;
}

export default function TokenRow({ name, symbol, amount, value, change, iconColor, logoUrl }: TokenRowProps) {
  const [imageError, setImageError] = useState(false);
  const isPositive = change > 0;
  const isNeutral = change === 0;
  const showLogo = logoUrl && !imageError;

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-surface-1 transition-colors cursor-pointer">
      {showLogo ? (
        <img 
          src={logoUrl} 
          alt={name}
          className="w-10 h-10 rounded-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${iconColor}`}>
          {symbol.charAt(0)}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-text-1 font-medium">{name}</div>
        <div className="text-text-3 text-sm">{amount} {symbol}</div>
      </div>
      <div className="text-right">
        <div className="text-text-1 font-medium">{value}</div>
        <div
          className={`text-sm font-medium ${
            isNeutral
              ? 'text-text-3'
              : isPositive
              ? 'text-success'
              : 'text-error'
          }`}
        >
          {isNeutral ? '0.0%' : `${isPositive ? '+' : ''}${change.toFixed(1)}%`}
        </div>
      </div>
    </div>
  );
}




