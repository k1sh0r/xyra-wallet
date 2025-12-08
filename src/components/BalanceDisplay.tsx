import React from 'react';

export default function BalanceDisplay() {
  return (
    <div className="px-4 py-6">
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-text-2 text-sm">Total Balance</span>
        <button className="p-1 hover:bg-surface-2 rounded transition-colors">
          <svg className="w-5 h-5 text-text-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
      </div>
      <div className="flex items-baseline justify-center gap-2 mb-3">
        <h1 className="text-4xl font-bold text-text-1">$24,562.80</h1>
      </div>
      <div className="flex items-center justify-center gap-2">
        <span className="text-text-1 font-medium">+$1,240.50</span>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/20">
          <svg className="w-3 h-3 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          <span className="text-success text-sm font-medium">5.24%</span>
        </div>
      </div>
    </div>
  );
}




