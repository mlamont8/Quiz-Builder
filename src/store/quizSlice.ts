import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Quiz, QuizAttempt, UserProgress, AppState } from '../types';

const initialState: AppState = {
  quizzes: [],
  currentQuiz: undefined,
  currentAttempt: undefined,
  timer: {
    timeRemaining: 0,
    isRunning: false,
    isPaused: false,
  },
  userProgress: [],
  isLoading: false,
  error: undefined,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | undefined>) => {
      state.error = action.payload;
    },
    addQuiz: (state, action: PayloadAction<Quiz>) => {
      state.quizzes.push(action.payload);
    },
    updateQuiz: (state, action: PayloadAction<Quiz>) => {
      const index = state.quizzes.findIndex(quiz => quiz.id === action.payload.id);
      if (index !== -1) {
        state.quizzes[index] = action.payload;
      }
    },
    deleteQuiz: (state, action: PayloadAction<string>) => {
      state.quizzes = state.quizzes.filter(quiz => quiz.id !== action.payload);
    },
    setCurrentQuiz: (state, action: PayloadAction<Quiz | undefined>) => {
      state.currentQuiz = action.payload;
    },
    setCurrentAttempt: (state, action: PayloadAction<QuizAttempt | undefined>) => {
      state.currentAttempt = action.payload;
    },
    updateUserProgress: (state, action: PayloadAction<UserProgress>) => {
      const index = state.userProgress.findIndex(
        progress => progress.userId === action.payload.userId && 
        progress.quizId === action.payload.quizId
      );
      if (index !== -1) {
        state.userProgress[index] = action.payload;
      } else {
        state.userProgress.push(action.payload);
      }
    },
    startTimer: (state, action: PayloadAction<{ timeRemaining: number; sectionId?: string; questionId?: string }>) => {
      state.timer = {
        timeRemaining: action.payload.timeRemaining,
        isRunning: true,
        isPaused: false,
        sectionId: action.payload.sectionId,
        questionId: action.payload.questionId,
      };
    },
    pauseTimer: (state) => {
      state.timer.isRunning = false;
      state.timer.isPaused = true;
    },
    resumeTimer: (state) => {
      state.timer.isRunning = true;
      state.timer.isPaused = false;
    },
    stopTimer: (state) => {
      state.timer = {
        timeRemaining: 0,
        isRunning: false,
        isPaused: false,
      };
    },
    decrementTimer: (state) => {
      if (state.timer.isRunning && state.timer.timeRemaining > 0) {
        state.timer.timeRemaining -= 1;
      }
    },
  },
});

export const {
  setLoading,
  setError,
  addQuiz,
  updateQuiz,
  deleteQuiz,
  setCurrentQuiz,
  setCurrentAttempt,
  updateUserProgress,
  startTimer,
  pauseTimer,
  resumeTimer,
  stopTimer,
  decrementTimer,
} = quizSlice.actions;

export default quizSlice.reducer;
