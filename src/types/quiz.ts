export type QuestionType = 'pg' | 'pg_kompleks' | 'bs' | 'menjodohkan';

export interface PGOption {
  key: string;
  label: string;
}

export interface StatementItem {
  id: number;
  text: string;
  correctAnswer: 'B' | 'S';
}

export interface MatchingItem {
  id: number;
  colA: string;
  correctColBKey: string;
  correctColBText: string;
}

export interface MatchingOption {
  key: string;
  text: string;
}

export interface Question {
  id: number;
  section: 'A' | 'B' | 'C' | 'D';
  sectionTitle: string;
  type: QuestionType;
  cognitiveLevel: string; // e.g. "C1", "C2", "C3", "C4", "C5"
  title: string;
  context?: string;
  // PG (Part A)
  options?: PGOption[];
  correctKey?: string;
  // PG Kompleks (Part B)
  multiOptions?: PGOption[];
  correctKeys?: string[];
  // Pernyataan Benar-Salah (Part C)
  statements?: StatementItem[];
  // Menjodohkan (Part D)
  matchingItems?: MatchingItem[];
  matchingOptions?: MatchingOption[];
  // Explanation
  pembahasan: string;
}

export interface StudentAttemptRecord {
  id: string;
  studentName: string;
  studentClass: string;
  subject: string;
  attemptNumber: number; // 1, 2, or 3
  score: number; // 0 to 100
  correctCount: number;
  incorrectCount: number;
  totalQuestions: number;
  durationSeconds: number;
  submittedAt: string;
  answers: Record<number, any>; // question.id -> answer
}
