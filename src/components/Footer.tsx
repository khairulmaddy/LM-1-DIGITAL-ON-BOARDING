import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 py-6 text-center text-slate-400 text-sm font-medium mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        <p className="text-slate-400 font-semibold tracking-wide">
          Copywrite by Khairul Maddy
        </p>
        <p className="text-slate-500 text-xs">
          Mata Pelajaran: <span className="text-indigo-400 font-medium">BISNIS DARING DAN PEMASARAN</span>
        </p>
      </div>
    </footer>
  );
};
