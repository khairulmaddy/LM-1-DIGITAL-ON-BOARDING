import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CoverScreen } from './components/CoverScreen';
import { QuizView } from './components/QuizView';
import { ResultReviewView } from './components/ResultReviewView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AdminLoginModal } from './components/AdminLoginModal';

import { QUESTIONS_DATA } from './data/questionsData';
import { Question, StudentAttemptRecord } from './types/quiz';
import { prepareQuestionsForAttempt, calculateQuizResult } from './utils/quizUtils';
import { saveRecord, getStudentAttempts } from './utils/storage';

export type AppView = 'cover' | 'quiz' | 'result' | 'admin';

export default function App() {
  const [view, setView] = useState<AppView>('cover');
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [currentAttemptNumber, setCurrentAttemptNumber] = useState(1);
  
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [lastCompletedRecord, setLastCompletedRecord] = useState<StudentAttemptRecord | null>(null);

  // Admin authentication state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  // Start quiz for a given student
  const handleStartQuiz = (name: string, className: string, attemptNumber: number) => {
    setStudentName(name);
    setStudentClass(className);
    setCurrentAttemptNumber(attemptNumber);

    // Prepare questions (shuffled if attempt 3)
    const prepared = prepareQuestionsForAttempt(QUESTIONS_DATA, attemptNumber);
    setActiveQuestions(prepared);
    setView('quiz');
  };

  // Submit quiz and calculate score
  const handleSubmitQuiz = (answers: Record<number, any>, durationSeconds: number) => {
    const { score, correctCount, incorrectCount, totalQuestions } = calculateQuizResult(
      activeQuestions,
      answers
    );

    const newRecord: StudentAttemptRecord = {
      id: `record_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      studentName: studentName.trim(),
      studentClass: studentClass.trim(),
      subject: 'BISNIS DARING DAN PEMASARAN',
      attemptNumber: currentAttemptNumber,
      score,
      correctCount,
      incorrectCount,
      totalQuestions,
      durationSeconds,
      submittedAt: new Date().toISOString(),
      answers
    };

    // Save to global localStorage
    saveRecord(newRecord);
    setLastCompletedRecord(newRecord);
    setView('result');
  };

  // Handle taking next attempt immediately from result screen
  const handleTakeNextAttempt = () => {
    const nextAttempt = currentAttemptNumber + 1;
    if (nextAttempt <= 3) {
      handleStartQuiz(studentName, studentClass, nextAttempt);
    } else {
      setView('cover');
    }
  };

  // Admin Login success
  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setIsAdminLoginModalOpen(false);
    setView('admin');
  };

  // Admin Logout
  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    if (view === 'admin') {
      setView('cover');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500 selection:text-white">
      
      {/* Top Bar Header */}
      <Header
        studentName={studentName}
        studentClass={studentClass}
        currentAttempt={view === 'quiz' || view === 'result' ? currentAttemptNumber : undefined}
        isQuizActive={view === 'quiz'}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => {
          if (isAdminLoggedIn) {
            setView('admin');
          } else {
            setIsAdminLoginModalOpen(true);
          }
        }}
        onAdminLogout={handleAdminLogout}
        onGoToHome={() => {
          if (view !== 'quiz' || window.confirm('Apakah Anda yakin ingin keluar dari pengerjaan ujian? Kemajuan pengerjaan Anda belum disimpan.')) {
            setView('cover');
          }
        }}
      />

      {/* Main Container View Routing */}
      <main className="flex-1">
        {view === 'cover' && (
          <CoverScreen
            onStartQuiz={handleStartQuiz}
            initialName={studentName}
            initialClass={studentClass}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            questions={activeQuestions}
            studentName={studentName}
            studentClass={studentClass}
            attemptNumber={currentAttemptNumber}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}

        {view === 'result' && lastCompletedRecord && (
          <ResultReviewView
            record={lastCompletedRecord}
            questions={activeQuestions}
            onBackToCover={() => setView('cover')}
            onTakeNextAttempt={currentAttemptNumber < 3 ? handleTakeNextAttempt : undefined}
          />
        )}

        {view === 'admin' && (
          isAdminLoggedIn ? (
            <AdminDashboardView onLogoutAdmin={handleAdminLogout} />
          ) : (
            <div className="p-8 text-center text-rose-400 font-bold">
              Akses ditolak. Silakan login sebagai Admin terlebih dahulu.
            </div>
          )
        )}
      </main>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Global Footer - Mandatory Copyright text at bottom */}
      <Footer />

    </div>
  );
}
