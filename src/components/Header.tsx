import React from 'react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-surface-1">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center relative">
          <div className="w-8 h-8 rounded-full bg-primary/20"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface-1"></div>
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-text-1 font-medium">Account 1</span>
            <svg className="w-4 h-4 text-text-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <div className="flex items-center gap-1.5 text-text-3 text-sm">
            <span>0x71C...9A23</span>
            <button className="hover:text-text-2 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-surface-2 rounded-lg transition-colors">
          <svg className="w-5 h-5 text-text-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        </button>
        <button className="relative p-2 hover:bg-surface-2 rounded-lg transition-colors">
          <svg className="w-5 h-5 text-text-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.21 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary"></div>
        </button>
      </div>
    </header>
  );
}




