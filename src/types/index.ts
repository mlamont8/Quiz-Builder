export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'text' | 'number';
  options?: string[];
  correctAnswer: string | number | boolean;
  points: number;
  explanation?: string;
  timeLimit?: number; // in seconds
}

export interface QuizSection {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  timeLimit?: number; // total time for section in seconds
  order: number;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  sections: QuizSection[];
  settings: QuizSettings;
  createdAt: Date;
  updatedAt: Date;
  author: string;
}

export interface QuizSettings {
  randomizeQuestions: boolean;
  randomizeSections: boolean;
  showProgress: boolean;
  allowReview: boolean;
  timeLimit?: number; // total quiz time in seconds
  passingScore?: number; // percentage
  maxAttempts?: number;
}

export interface UserAnswer {
  questionId: string;
  answer: string | number | boolean;
  timeSpent: number; // in seconds
  isCorrect: boolean;
  timestamp: Date;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: UserAnswer[];
  score: number;
  totalPoints: number;
  percentage: number;
  timeSpent: number; // total time in seconds
  completedAt: Date;
  passed: boolean;
}

export interface UserProgress {
  userId: string;
  quizId: string;
  attempts: QuizAttempt[];
  bestScore: number;
  totalAttempts: number;
  lastAttempt?: Date;
  averageTime: number;
}

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  sectionId?: string;
  questionId?: string;
}

export interface AppState {
  quizzes: Quiz[];
  currentQuiz?: Quiz;
  currentAttempt?: QuizAttempt;
  timer: TimerState;
  userProgress: UserProgress[];
  isLoading: boolean;
  error?: string;
}
