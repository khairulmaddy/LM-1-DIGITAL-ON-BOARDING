import React, { useState, useEffect } from 'react';
import { User, GraduationCap, BookOpen, Play, CheckCircle2, RotateCcw, AlertCircle, History, Sparkles } from 'lucide-react';
import { StudentAttemptRecord } from '../types/quiz';
import { getStudentAttempts, formatDuration } from '../utils/storage';

interface CoverScreenProps {
  onStartQuiz: (name: string, className: string, attemptNumber: number) => void;
  initialName?: string;
  initialClass?: string;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  onStartQuiz,
  initialName = '',
  initialClass = ''
}) => {
  const [studentName, setStudentName] = useState(initialName);
  const [studentClass, setStudentClass] = useState(initialClass);
  const [attemptsHistory, setAttemptsHistory] = useState<StudentAttemptRecord[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch attempt history whenever name or class changes
  useEffect(() => {
    if (studentName.trim() && studentClass.trim()) {
      const records = getStudentAttempts(studentName, studentClass);
      setAttemptsHistory(records);
    } else {
      setAttemptsHistory([]);
    }
  }, [studentName, studentClass]);

  const completedAttemptsCount = attemptsHistory.length;
  const nextAttemptNumber = completedAttemptsCount + 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setErrorMsg('Silakan masukkan Nama Lengkap Siswa terlebih dahulu.');
      return;
    }
    if (!studentClass.trim()) {
      setErrorMsg('Silakan masukkan Kelas Anda (contoh: XI BDP 1).');
      return;
    }
    if (completedAttemptsCount >= 3) {
      setErrorMsg('Anda telah menggunakan seluruh 3 kesempatan ujian untuk nama dan kelas ini.');
      return;
    }
    setErrorMsg('');
    onStartQuiz(studentName.trim(), studentClass.trim(), nextAttemptNumber);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden bg-slate-950">
      
      {/* Dynamic Animated Ambient Light Background */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-1000 pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-pink-600/15 rounded-full blur-3xl animate-pulse delay-500 pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl mx-auto">
        
        {/* Main Cover Card */}
        <div className="backdrop-blur-xl bg-slate-900/85 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Animated Vibrant Banner Header */}
          <div className="relative p-6 sm:p-8 text-center bg-gradient-to-br from-indigo-900/90 via-slate-900 to-purple-900/90 border-b border-indigo-500/20">
            
            {/* Glowing Tag Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Aplikasi Evaluasi & Assessment Interaktif</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
              BISNIS DARING DAN PEMASARAN
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Topik: <span className="text-indigo-300 font-semibold">Digital Onboarding</span>
            </p>

            <div className="mt-4 inline-flex items-center space-x-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Total 40 Soal (Pilihan Ganda, Kompleks, Benar-Salah, Menjodohkan)</span>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8 space-y-6">

            {/* Attempt Information Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`p-3.5 rounded-xl border transition-all ${
                completedAttemptsCount >= 1 
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                  : nextAttemptNumber === 1 
                  ? 'bg-indigo-950/60 border-indigo-500/50 text-indigo-200 ring-2 ring-indigo-500/30' 
                  : 'bg-slate-800/40 border-slate-700/50 text-slate-400'
              }`}>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Kesempatan 1</span>
                  {completedAttemptsCount >= 1 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-medium">Lengkap + Pembahasan</div>
              </div>

              <div className={`p-3.5 rounded-xl border transition-all ${
                completedAttemptsCount >= 2 
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                  : nextAttemptNumber === 2 
                  ? 'bg-indigo-950/60 border-indigo-500/50 text-indigo-200 ring-2 ring-indigo-500/30' 
                  : 'bg-slate-800/40 border-slate-700/50 text-slate-400'
              }`}>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Kesempatan 2</span>
                  {completedAttemptsCount >= 2 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-medium">Lengkap + Pembahasan</div>
              </div>

              <div className={`p-3.5 rounded-xl border transition-all ${
                completedAttemptsCount >= 3 
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                  : nextAttemptNumber === 3 
                  ? 'bg-purple-950/60 border-purple-500/50 text-purple-200 ring-2 ring-purple-500/30' 
                  : 'bg-slate-800/40 border-slate-700/50 text-slate-400'
              }`}>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Kesempatan 3</span>
                  {completedAttemptsCount >= 3 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-medium text-amber-300/90 font-semibold">🎲 Acak Soal & Opsi</div>
              </div>
            </div>

            {errorMsg && (
              <div className="flex items-center space-x-2 bg-rose-950/60 border border-rose-500/50 text-rose-200 text-sm p-3.5 rounded-xl">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Nama Siswa Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Nama Lengkap Siswa <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-indigo-400" />
                  </div>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Ketikkan nama lengkap siswa..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-medium transition-all"
                    required
                  />
                </div>
              </div>

              {/* Kelas Blank Text Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Kelas Siswa <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <GraduationCap className="h-5 w-5 text-purple-400" />
                  </div>
                  <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder="Contoh: XI BDP 1, XI AKL 2, XII OTKP..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm font-medium transition-all"
                    required
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Ketikkan nama kelas secara bebas (Isian Teks Kosong).
                </p>
              </div>

              {/* Mata Pelajaran Disabled Info */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Mata Pelajaran
                </label>
                <div className="w-full px-4 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-slate-300 font-bold text-sm flex items-center justify-between">
                  <span>BISNIS DARING DAN PEMASARAN</span>
                  <span className="text-xs font-normal text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-md border border-indigo-800">Wajib</span>
                </div>
              </div>

              {/* Start Button */}
              <button
                type="submit"
                disabled={completedAttemptsCount >= 3}
                className={`w-full mt-4 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg ${
                  completedAttemptsCount >= 3
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : nextAttemptNumber === 3
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-purple-600/30 hover:shadow-purple-600/50 active:scale-[0.98]'
                    : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30 hover:shadow-indigo-600/50 active:scale-[0.98]'
                }`}
              >
                {completedAttemptsCount >= 3 ? (
                  <span>Kesempatan Ujian Sudah Habis (3/3)</span>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    <span>
                      Mulai Ujian (Kesempatan Ke-{nextAttemptNumber}
                      {nextAttemptNumber === 3 ? ' - Acak Soal & Opsi' : ''})
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* Existing Student Attempt History Summary */}
            {attemptsHistory.length > 0 && (
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  <History className="w-4 h-4 text-indigo-400" />
                  <span>Riwayat Ujian Terakhir untuk Siswa Ini ({attemptsHistory.length}/3 Kesempatan)</span>
                </div>

                <div className="space-y-2">
                  {attemptsHistory.map((rec) => (
                    <div 
                      key={rec.id}
                      className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-indigo-300">Kesempatan #{rec.attemptNumber}</span>
                        <span className="text-slate-400 ml-2">• Durasi: {formatDuration(rec.durationSeconds)}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-300 font-semibold">{rec.correctCount}/{rec.totalQuestions} Benar</span>
                        <span className="text-sm font-extrabold text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-lg border border-emerald-800">
                          {rec.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
