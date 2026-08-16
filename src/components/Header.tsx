import React from 'react';
import { Shield, KeyRound, LogOut, Award, UserCheck, Clock } from 'lucide-react';
import { formatDuration } from '../utils/storage';

interface HeaderProps {
  studentName?: string;
  studentClass?: string;
  currentAttempt?: number;
  timerSeconds?: number;
  isQuizActive?: boolean;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  onAdminLogout: () => void;
  onGoToHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  studentName,
  studentClass,
  currentAttempt,
  timerSeconds,
  isQuizActive,
  isAdminLoggedIn,
  onOpenAdminLogin,
  onAdminLogout,
  onGoToHome
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-900/90 border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Zone - Single line text/logo */}
        <div 
          onClick={onGoToHome}
          className="flex items-center space-x-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Award className="w-5 h-5 text-indigo-400 group-hover:text-pink-400 transition-colors" />
            </div>
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent whitespace-nowrap">
              BISNIS DARING DAN PEMASARAN
            </h1>
            <p className="text-[11px] text-indigo-400/80 font-medium tracking-wide uppercase leading-none hidden sm:block">
              Ujian & Assessment Digital
            </p>
          </div>
        </div>

        {/* Center Zone - Active Quiz info or Stopwatch */}
        <div className="hidden md:flex items-center space-x-4">
          {isQuizActive && timerSeconds !== undefined && (
            <div className="flex items-center space-x-2 bg-slate-800/80 border border-indigo-500/30 px-3.5 py-1.5 rounded-full shadow-inner animate-pulse">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-mono font-bold text-emerald-400 tracking-wider">
                {formatDuration(timerSeconds)}
              </span>
            </div>
          )}

          {studentName && (
            <div className="flex items-center space-x-2 bg-slate-800/60 border border-slate-700/60 px-3 py-1 rounded-full text-xs text-slate-300">
              <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-semibold text-white max-w-[120px] truncate">{studentName}</span>
              {studentClass && <span className="text-slate-400">({studentClass})</span>}
              {currentAttempt && (
                <span className="bg-indigo-600/80 text-indigo-100 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                  Kesempatan {currentAttempt}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Zone - Admin Portal */}
        <div className="flex items-center space-x-3 shrink-0">
          {isAdminLoggedIn ? (
            <button
              onClick={onAdminLogout}
              className="inline-flex items-center space-x-2 bg-rose-600/90 hover:bg-rose-600 text-white text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-200 shadow-md shadow-rose-600/20 active:scale-95"
            >
              <LogOut className="w-4 h-4" />
              <span className="whitespace-nowrap">Keluar Admin</span>
            </button>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all duration-200 shadow-md shadow-amber-500/20 hover:shadow-amber-500/30 active:scale-95"
              title="Akses Portal Admin"
            >
              <KeyRound className="w-4 h-4 text-slate-950" />
              <span className="whitespace-nowrap">Admin 🔑</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
