import React, { useState, useEffect } from 'react';
import { Question } from '../types/quiz';
import { QuestionCard } from './QuestionCard';
import { formatDuration } from '../utils/storage';
import { ChevronLeft, ChevronRight, Grid, Send, Clock, AlertTriangle, X } from 'lucide-react';

interface QuizViewProps {
  questions: Question[];
  studentName: string;
  studentClass: string;
  attemptNumber: number;
  onSubmitQuiz: (answers: Record<number, any>, durationSeconds: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  questions,
  studentName,
  studentClass,
  attemptNumber,
  onSubmitQuiz
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Stopwatch timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentQuestion = questions[currentIndex];

  const handleAnswerChange = (questionId: number, val: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val
    }));
  };

  const isAnswered = (q: Question) => {
    const ans = answers[q.id];
    if (ans === undefined || ans === null) return false;
    if (typeof ans === 'string') return ans.trim().length > 0;
    if (Array.isArray(ans)) return ans.length > 0;
    if (typeof ans === 'object') return Object.keys(ans).length > 0;
    return false;
  };

  const answeredCount = questions.filter(isAnswered).length;
  const totalQuestions = questions.length;

  const handleConfirmSubmit = () => {
    setShowConfirmModal(false);
    onSubmitQuiz(answers, timerSeconds);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-white p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Top Header Controls Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
          
          {/* Student Badge & Attempt */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-400 text-sm">
              #{attemptNumber}
            </div>
            <div>
              <div className="font-extrabold text-white text-sm sm:text-base">{studentName}</div>
              <div className="text-xs text-slate-400 font-medium">
                Kelas: <span className="text-indigo-300 font-bold">{studentClass}</span> • Kesempatan {attemptNumber}/3
                {attemptNumber === 3 && <span className="ml-1 text-amber-300 font-bold">(Acak Soal & Opsi)</span>}
              </div>
            </div>
          </div>

          {/* Stopwatch & Question Drawer Trigger */}
          <div className="flex items-center space-x-3">
            
            {/* Live Stopwatch Timer */}
            <div className="flex items-center space-x-2 bg-slate-950 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl">
              <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="font-mono font-bold text-emerald-400 text-sm sm:text-base">
                {formatDuration(timerSeconds)}
              </span>
            </div>

            {/* Questions Grid Button */}
            <button
              onClick={() => setIsGridOpen(true)}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl transition-all"
            >
              <Grid className="w-4 h-4 text-indigo-400" />
              <span>Daftar Soal ({answeredCount}/{totalQuestions})</span>
            </button>

          </div>

        </div>

        {/* Question Card Display */}
        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          answer={answers[currentQuestion.id]}
          onAnswerChange={handleAnswerChange}
          isReviewMode={false}
        />

        {/* Bottom Navigation & Submit Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
              currentIndex === 0
                ? 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 active:scale-95'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          {currentIndex < totalQuestions - 1 ? (
            <button
              onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setShowConfirmModal(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Selesaikan Ujian</span>
            </button>
          )}

        </div>

      </div>

      {/* ================= QUESTIONS GRID MODAL ================= */}
      {isGridOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-lg font-bold text-white flex items-center space-x-2">
                <Grid className="w-5 h-5 text-indigo-400" />
                <span>Navigasi Soal Ujian (Total {totalQuestions})</span>
              </h4>
              <button
                onClick={() => setIsGridOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-400 flex items-center space-x-4">
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
                <span>Sudah Dijawab ({answeredCount})</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded bg-slate-800 border border-slate-700 inline-block" />
                <span>Belum Dijawab ({totalQuestions - answeredCount})</span>
              </span>
            </div>

            {/* Grid of 40 numbers */}
            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2.5 max-h-[60vh] overflow-y-auto p-1">
              {questions.map((q, idx) => {
                const filled = isAnswered(q);
                const isCurrent = idx === currentIndex;

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsGridOpen(false);
                    }}
                    className={`h-11 rounded-xl text-xs font-extrabold transition-all flex flex-col items-center justify-center ${
                      isCurrent
                        ? 'ring-2 ring-indigo-400 bg-indigo-600 text-white'
                        : filled
                        ? 'bg-emerald-600/90 hover:bg-emerald-500 text-white border border-emerald-400/40'
                        : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'
                    }`}
                  >
                    <span>{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex justify-between items-center border-t border-slate-800">
              <button
                onClick={() => setIsGridOpen(false)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 rounded-xl"
              >
                Tutup Navigasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CONFIRM SUBMIT MODAL ================= */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl text-center">
            
            <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto text-amber-400">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-extrabold text-white">Selesaikan Ujian Sekarang?</h4>
              <p className="text-slate-300 text-sm">
                Anda telah menjawab <span className="text-emerald-400 font-bold">{answeredCount}</span> dari{' '}
                <span className="text-white font-bold">{totalQuestions}</span> soal.
                {totalQuestions - answeredCount > 0 && (
                  <span className="block text-rose-400 text-xs font-semibold mt-1">
                    Masih ada {totalQuestions - answeredCount} soal yang belum Anda jawab!
                  </span>
                )}
              </p>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-400">
              Durasi Waktu Pengerjaan: <span className="text-emerald-400 font-mono font-bold">{formatDuration(timerSeconds)}</span>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 rounded-xl transition-all"
              >
                Kembali Periksa
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg transition-all"
              >
                Ya, Selesaikan!
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
