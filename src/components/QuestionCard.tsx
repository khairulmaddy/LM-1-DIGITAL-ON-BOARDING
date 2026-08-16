import React from 'react';
import { Question } from '../types/quiz';
import { Check, X, BookOpen, AlertCircle, Sparkles } from 'lucide-react';
import { isQuestionCorrect } from '../utils/quizUtils';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  answer: any;
  onAnswerChange: (questionId: number, answer: any) => void;
  isReviewMode?: boolean;
  showPembahasan?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  answer,
  onAnswerChange,
  isReviewMode = false,
  showPembahasan = true
}) => {
  const isCorrect = isReviewMode ? isQuestionCorrect(question, answer) : false;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-6">
      
      {/* Question Header & Section Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-2.5">
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-sm">
            {question.sectionTitle.split('.')[0]}. Section
          </span>
          <span className="bg-slate-800 text-indigo-300 font-semibold text-xs px-2.5 py-1 rounded-md border border-slate-700">
            Kognitif: {question.cognitiveLevel}
          </span>
          <span className="text-slate-400 text-xs font-semibold">
            {question.type === 'pg' && 'Pilihan Ganda'}
            {question.type === 'pg_kompleks' && 'Pilihan Ganda Kompleks (Bisa >1 Jawaban)'}
            {question.type === 'bs' && 'Benar / Salah'}
            {question.type === 'menjodohkan' && 'Menjodohkan'}
          </span>
        </div>

        <div className="text-xs font-bold text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
          Soal {currentIndex + 1} dari {totalQuestions}
        </div>
      </div>

      {/* Review Banner if in Review Mode */}
      {isReviewMode && (
        <div className={`p-4 rounded-xl border flex items-center space-x-3 ${
          isCorrect 
            ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-200' 
            : 'bg-rose-950/70 border-rose-500/60 text-rose-200'
        }`}>
          {isCorrect ? (
            <>
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-emerald-400 stroke-[3]" />
              </div>
              <div>
                <div className="font-bold text-sm text-emerald-300">Jawaban Anda BENAR (+1 Point)</div>
                <div className="text-xs text-emerald-200/80">Jawaban Anda sudah sesuai dengan kunci jawaban.</div>
              </div>
            </>
          ) : (
            <>
              <div className="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400 flex items-center justify-center shrink-0">
                <X className="w-5 h-5 text-rose-400 stroke-[3]" />
              </div>
              <div>
                <div className="font-bold text-sm text-rose-300">Jawaban Anda SALAH (0 Point)</div>
                <div className="text-xs text-rose-200/80">Periksa kunci jawaban dan pembahasan di bawah ini.</div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Question Context & Title */}
      <div className="space-y-3">
        <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
          {question.title}
        </h3>
        {question.context && (
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 text-sm sm:text-base leading-relaxed font-medium">
            {question.context}
          </div>
        )}
      </div>

      {/* ================= TYPE 1: PILIHAN GANDA (pg) ================= */}
      {question.type === 'pg' && question.options && (
        <div className="space-y-3 pt-2">
          {question.options.map((opt) => {
            const isSelected = String(answer || '').toUpperCase() === opt.key.toUpperCase();
            const isKey = isReviewMode && String(question.correctKey || '').toUpperCase() === opt.key.toUpperCase();

            let optionStyle = 'bg-slate-950/90 border-slate-800 hover:border-indigo-500/50 text-white';
            if (isReviewMode) {
              if (isKey) {
                optionStyle = 'bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 ring-2 ring-emerald-500/30';
              } else if (isSelected && !isKey) {
                optionStyle = 'bg-rose-950/90 border-2 border-rose-400 text-rose-100';
              } else {
                optionStyle = 'bg-slate-950/40 border-slate-800/80 text-slate-400 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'bg-indigo-950/90 border-2 border-indigo-500 text-indigo-100 ring-2 ring-indigo-500/30';
            }

            return (
              <label
                key={opt.key}
                className={`flex items-start space-x-3.5 p-4 rounded-xl border transition-all cursor-pointer ${optionStyle}`}
              >
                <input
                  type="radio"
                  name={`question_${question.id}`}
                  value={opt.key}
                  disabled={isReviewMode}
                  checked={isSelected}
                  onChange={() => !isReviewMode && onAnswerChange(question.id, opt.key)}
                  className="mt-1 w-4 h-4 text-indigo-600 bg-slate-900 border-slate-700 focus:ring-indigo-500 shrink-0"
                />
                <div className="flex-1 text-sm sm:text-base font-semibold leading-normal">
                  <span className="font-extrabold mr-2 text-indigo-400">{opt.key}.</span>
                  <span className="text-white font-medium">{opt.label}</span>
                  {isReviewMode && isKey && (
                    <span className="ml-3 text-xs bg-emerald-500 text-slate-950 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                      Kunci Jawaban ✓
                    </span>
                  )}
                  {isReviewMode && isSelected && !isKey && (
                    <span className="ml-3 text-xs bg-rose-500 text-white font-extrabold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                      Pilihan Anda (Salah)
                    </span>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      )}

      {/* ================= TYPE 2: PILIHAN GANDA KOMPLEKS (pg_kompleks) ================= */}
      {question.type === 'pg_kompleks' && question.multiOptions && (
        <div className="space-y-3 pt-2">
          <div className="text-xs text-indigo-300 font-semibold bg-indigo-950/60 border border-indigo-800/50 p-2.5 rounded-lg flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Pilihlah SEMUA opsi jawaban yang Anda anggap BENAR (Bisa mencentang lebih dari satu pilihan).</span>
          </div>

          {question.multiOptions.map((opt) => {
            const currentSelectedList: string[] = Array.isArray(answer) ? answer : [];
            const isSelected = currentSelectedList.includes(opt.key);
            const isKey = isReviewMode && question.correctKeys?.includes(opt.key);

            let optionStyle = 'bg-slate-950/90 border-slate-800 hover:border-indigo-500/50 text-white';
            if (isReviewMode) {
              if (isKey) {
                optionStyle = 'bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 ring-2 ring-emerald-500/30';
              } else if (isSelected && !isKey) {
                optionStyle = 'bg-rose-950/90 border-2 border-rose-400 text-rose-100';
              } else {
                optionStyle = 'bg-slate-950/40 border-slate-800/80 text-slate-400 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'bg-indigo-950/90 border-2 border-indigo-500 text-indigo-100 ring-2 ring-indigo-500/30';
            }

            const toggleMultiOption = (key: string) => {
              if (isReviewMode) return;
              if (isSelected) {
                onAnswerChange(question.id, currentSelectedList.filter((k) => k !== key));
              } else {
                onAnswerChange(question.id, [...currentSelectedList, key]);
              }
            };

            return (
              <label
                key={opt.key}
                className={`flex items-start space-x-3.5 p-4 rounded-xl border transition-all cursor-pointer ${optionStyle}`}
              >
                <input
                  type="checkbox"
                  disabled={isReviewMode}
                  checked={isSelected}
                  onChange={() => toggleMultiOption(opt.key)}
                  className="mt-1 w-4 h-4 text-indigo-600 bg-slate-900 border-slate-700 rounded focus:ring-indigo-500 shrink-0"
                />
                <div className="flex-1 text-sm sm:text-base font-semibold leading-normal">
                  <span className="font-extrabold mr-2 text-indigo-400">{opt.key}.</span>
                  <span className="text-white font-medium">{opt.label}</span>
                  {isReviewMode && isKey && (
                    <span className="ml-3 text-xs bg-emerald-500 text-slate-950 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                      Kunci Jawaban ✓
                    </span>
                  )}
                  {isReviewMode && isSelected && !isKey && (
                    <span className="ml-3 text-xs bg-rose-500 text-white font-extrabold px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                      Pilihan Anda (Salah)
                    </span>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      )}

      {/* ================= TYPE 3: PERNYATAAN BENAR - SALAH (bs) ================= */}
      {question.type === 'bs' && question.statements && (
        <div className="space-y-4 pt-2">
          <div className="text-xs text-indigo-300 font-semibold bg-indigo-950/60 border border-indigo-800/50 p-2.5 rounded-lg">
            Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!
          </div>

          <div className="space-y-3">
            {question.statements.map((stmt) => {
              const userStmtAnswer = answer?.[stmt.id];
              const isCorrectStmt = isReviewMode && userStmtAnswer === stmt.correctAnswer;

              return (
                <div
                  key={stmt.id}
                  className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <p className="text-sm sm:text-base text-white font-semibold flex-1">
                    {stmt.text}
                  </p>

                  <div className="flex items-center space-x-2 shrink-0">
                    {/* Button B */}
                    <button
                      type="button"
                      disabled={isReviewMode}
                      onClick={() => !isReviewMode && onAnswerChange(question.id, { ...(answer || {}), [stmt.id]: 'B' })}
                      className={`px-4 py-2 rounded-lg font-extrabold text-xs transition-all ${
                        userStmtAnswer === 'B'
                          ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                          : isReviewMode && stmt.correctAnswer === 'B'
                          ? 'bg-emerald-950 border border-emerald-500 text-emerald-300'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      B (BENAR)
                    </button>

                    {/* Button S */}
                    <button
                      type="button"
                      disabled={isReviewMode}
                      onClick={() => !isReviewMode && onAnswerChange(question.id, { ...(answer || {}), [stmt.id]: 'S' })}
                      className={`px-4 py-2 rounded-lg font-extrabold text-xs transition-all ${
                        userStmtAnswer === 'S'
                          ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                          : isReviewMode && stmt.correctAnswer === 'S'
                          ? 'bg-rose-950 border border-rose-500 text-rose-300'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      S (SALAH)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TYPE 4: MENJODOHKAN (menjodohkan) ================= */}
      {question.type === 'menjodohkan' && question.matchingItems && question.matchingOptions && (
        <div className="space-y-4 pt-2">
          <div className="text-xs text-indigo-300 font-semibold bg-indigo-950/60 border border-indigo-800/50 p-2.5 rounded-lg">
            Pilihlah pasangan yang paling tepat dari Kolom B untuk istilah pada Kolom A berikut!
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
            <div className="text-base sm:text-lg font-extrabold text-indigo-300">
              Kolom A: <span className="text-white">{question.matchingItems[0].colA}</span>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Pilih Pasangan Kolom B:
              </label>
              <select
                value={answer || ''}
                disabled={isReviewMode}
                onChange={(e) => !isReviewMode && onAnswerChange(question.id, e.target.value)}
                className="w-full p-3.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-medium text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">-- Pilih Penjelasan Kolom B --</option>
                {question.matchingOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.text}
                  </option>
                ))}
              </select>
            </div>

            {isReviewMode && (
              <div className="p-3 bg-slate-900/90 border border-emerald-500/40 rounded-lg text-xs space-y-1">
                <span className="font-bold text-emerald-400 block">Kunci Pasangan Benar:</span>
                <span className="text-slate-200 font-medium">{question.matchingItems[0].correctColBText}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= PEMBAHASAN CARD ================= */}
      {isReviewMode && showPembahasan && (
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-indigo-300 font-extrabold text-sm uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>Pembahasan / Penjelasan Soal:</span>
          </div>

          <div className="p-4 bg-slate-950 border border-indigo-900/50 rounded-xl text-slate-100 text-sm leading-relaxed font-medium">
            {question.pembahasan}
          </div>
        </div>
      )}

    </div>
  );
};
