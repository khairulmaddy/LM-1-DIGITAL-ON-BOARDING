import { Question } from '../types/quiz';

/**
 * Fisher-Yates array shuffle helper
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Prepares questions list based on attempt number.
 * Attempt 1 & 2: Original ordered questions and original options.
 * Attempt 3: Shuffled questions and shuffled options.
 */
export function prepareQuestionsForAttempt(questions: Question[], attemptNumber: number): Question[] {
  if (attemptNumber !== 3) {
    return questions;
  }

  // Attempt 3: Shuffle questions and shuffle options
  const shuffledQuestions = shuffleArray(questions).map((q) => {
    const cloned = { ...q };

    // If Part A (PG): shuffle options
    if (cloned.type === 'pg' && cloned.options) {
      cloned.options = shuffleArray(cloned.options);
    }

    // If Part B (PG Kompleks): shuffle multiOptions
    if (cloned.type === 'pg_kompleks' && cloned.multiOptions) {
      cloned.multiOptions = shuffleArray(cloned.multiOptions);
    }

    // If Part D (Menjodohkan): shuffle matchingOptions
    if (cloned.type === 'menjodohkan' && cloned.matchingOptions) {
      cloned.matchingOptions = shuffleArray(cloned.matchingOptions);
    }

    return cloned;
  });

  return shuffledQuestions;
}

/**
 * Evaluates whether student's answer for a single question is correct or wrong.
 */
export function isQuestionCorrect(question: Question, answer: any): boolean {
  if (answer === undefined || answer === null) return false;

  switch (question.type) {
    case 'pg': {
      // answer is a string key (e.g. 'B')
      return String(answer).toUpperCase() === String(question.correctKey).toUpperCase();
    }

    case 'pg_kompleks': {
      // answer is an array of selected keys e.g. ['A', 'C', 'D']
      if (!Array.isArray(answer) || !question.correctKeys) return false;
      if (answer.length !== question.correctKeys.length) return false;
      const userSorted = [...answer].sort();
      const correctSorted = [...question.correctKeys].sort();
      return userSorted.every((val, index) => val === correctSorted[index]);
    }

    case 'bs': {
      // answer is an object mapping statement id -> 'B' | 'S' e.g. { 1: 'S', 2: 'B', 3: 'B', 4: 'S' }
      if (typeof answer !== 'object' || !question.statements) return false;
      return question.statements.every((stmt) => answer[stmt.id] === stmt.correctAnswer);
    }

    case 'menjodohkan': {
      // answer is a string key (e.g. 'P' or 'W' or 'V')
      if (!question.matchingItems || question.matchingItems.length === 0) return false;
      const expectedKey = question.matchingItems[0].correctColBKey;
      return String(answer).trim().toUpperCase() === String(expectedKey).trim().toUpperCase();
    }

    default:
      return false;
  }
}

/**
 * Calculates complete result for a quiz submission.
 */
export function calculateQuizResult(questions: Question[], answers: Record<number, any>) {
  let correctCount = 0;

  questions.forEach((q) => {
    const userAnswer = answers[q.id];
    if (isQuestionCorrect(q, userAnswer)) {
      correctCount += 1;
    }
  });

  const totalQuestions = questions.length;
  const incorrectCount = totalQuestions - correctCount;
  const score = Math.round((correctCount / totalQuestions) * 100);

  return {
    score,
    correctCount,
    incorrectCount,
    totalQuestions
  };
}
