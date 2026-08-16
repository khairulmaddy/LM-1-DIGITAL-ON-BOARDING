import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Question, StudentAttemptRecord } from '../types/quiz';
import { QuestionCard } from './QuestionCard';
import { formatDuration } from '../utils/storage';
import { Trophy, CheckCircle2, XCircle, Clock, RotateCcw, Home, Sparkles, BookOpen, User } from 'lucide-react';

interface ResultReviewViewProps {
  record: StudentAttemptRecord;
  questions: Question[];
  onBackToCover: () => void;
  onTakeNextAttempt?: () => void;
}

export const ResultReviewView: React.FC<ResultReviewViewProps> = ({
  record,
  questions,
  onBackToCover,
  onTakeNextAttempt
}) => {
  useEffect(() => {
    // Fire celebratory confetti on view mount
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Ignore if canvas-confetti fails
    }
  }, []);

  const isAttempt1Or2 = record.attemptNumber === 1 || record.attemptNumber === 2;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-white p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Score Summary Card */}
        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center space-y-6">
          
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Trophy className="w-64 h-64 text-indigo-400" />
          </div>

          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Hasil Evaluasi Ujian - Kesempatan #{record.attemptNumber}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {record.studentName}
            </h2>
            <p className="text-slate-300 text-sm font-medium">
              Kelas: <span className="text-indigo-300 font-bold">{record.studentClass}</span> • Mata Pelajaran: <span className="text-purple-300 font-bold">{record.subject}</span>
            </p>
          </div>

          {/* Main Score Pill */}
          <div className="inline-block relative z-10 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-inner my-2">
            <div className="text-xs uppercase font-extrabold tracking-widest text-slate-400 mb-1">
              SKOR AKHIR
            </div>
            <div className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              {record.score}
            </div>
            <div className="text-xs text-slate-400 font-semibold mt-1">
              {record.score >= 75 ? '🎉 Lulus / Performa Sangat Baik!' : '💪 Tetap Semangat Mempelajari Materi!'}
            </div>
          </div>

          {/* Metrics Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10 max-w-2xl mx-auto">
            
            <div className="p-3.5 bg-slate-900/90 border border-emerald-500/40 rounded-xl">
              <div className="flex items-center justify-center space-x-1.5 text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Benar</span>
              </div>
              <div className="text-2xl font-black text-white">{record.correctCount}</div>
              <div className="text-[11px] text-slate-400 font-medium">Soal</div>
            </div>

            <div className="p-3.5 bg-slate-900/90 border border-rose-500/40 rounded-xl">
              <div className="flex items-center justify-center space-x-1.5 text-rose-400 mb-1">
                <XCircle className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Salah</span>
              </div>
              <div className="text-2xl font-black text-white">{record.incorrectCount}</div>
              <div className="text-[11px] text-slate-400 font-medium">Soal</div>
            </div>

            <div className="p-3.5 bg-slate-900/90 border border-indigo-500/40 rounded-xl">
              <div className="flex items-center justify-center space-x-1.5 text-indigo-400 mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Total Soal</span>
              </div>
              <div className="text-2xl font-black text-white">{record.totalQuestions}</div>
              <div className="text-[11px] text-slate-400 font-medium">Butir</div>
            </div>

            <div className="p-3.5 bg-slate-900/90 border border-amber-500/40 rounded-xl">
              <div className="flex items-center justify-center space-x-1.5 text-amber-400 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Durasi</span>
              </div>
              <div className="text-lg font-black text-white">{formatDuration(record.durationSeconds)}</div>
              <div className="text-[11px] text-slate-400 font-medium">Detik/Menit</div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 relative z-10">
            <button
              onClick={onBackToCover}
              className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md active:scale-95"
            >
              <Home className="w-4 h-4 text-indigo-400" />
              <span>Kembali ke Halaman Depan</span>
            </button>

            {record.attemptNumber < 3 && onTakeNextAttempt && (
              <button
                onClick={onTakeNextAttempt}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Lanjut Kesempatan Ke-{record.attemptNumber + 1}</span>
              </button>
            )}
          </div>

        </div>

        {/* Conditional Review Content based on Attempt Number */}
        {isAttempt1Or2 ? (
          /* ================= ATTEMPT 1 & 2: SHOW DETAILED ANSWERS & PEMBAHASAN ================= */
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2 text-lg font-extrabold text-white">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span>Pembahasan & Kunci Jawaban Lengkap (Kesempatan #{record.attemptNumber})</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">40 Soal Evaluasi</span>
            </div>

            <div className="space-y-6">
              {questions.map((q, idx) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  currentIndex={idx}
                  totalQuestions={questions.length}
                  answer={record.answers[q.id]}
                  onAnswerChange={() => {}}
                  isReviewMode={true}
                  showPembahasan={true}
                />
              ))}
            </div>
          </div>
        ) : (
          /* ================= ATTEMPT 3: FINAL SUMMARY RESULT ONLY ================= */
          <div className="p-6 bg-slate-900 border border-purple-500/30 rounded-2xl text-center space-y-4">
            <div className="inline-flex items-center space-x-2 text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold">
              <span>🎲 Ujian Kesempatan Terakhir (Selesai)</span>
            </div>
            <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
              Anda telah menyelesaikan ujian kesempatan ke-3 (Kesempatan Terakhir dengan soal & opsi diacak).
              Hasil akhir Anda telah tersimpan secara otomatis dalam database penilaian.
            </p>
            <div className="pt-2">
              <button
                onClick={onBackToCover}
                className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all"
              >
                <Home className="w-4 h-4" />
                <span>Kembali ke Halaman Depan</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
