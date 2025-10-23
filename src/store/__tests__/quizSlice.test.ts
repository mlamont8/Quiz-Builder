import { configureStore } from '@reduxjs/toolkit';
import quizReducer, {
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
  setLoading,
  setError,
} from '../../store/quizSlice';
import { Quiz, QuizAttempt, UserProgress } from '../../types';

const createTestStore = () => {
  return configureStore({
    reducer: {
      quiz: quizReducer,
    },
  });
};

describe('Quiz Redux Store', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  describe('Initial State', () => {
    it('has correct initial state', () => {
      const state = store.getState();
      
      expect(state.quiz).toEqual({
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
      });
    });
  });

  describe('Quiz Management', () => {
    const mockQuiz: Quiz = {
      id: 'quiz-1',
      title: 'Test Quiz',
      description: 'A test quiz',
      sections: [],
      settings: {
        randomizeQuestions: false,
        randomizeSections: false,
        showProgress: true,
        allowReview: true,
        passingScore: 70,
        maxAttempts: 3,
      },
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2023-01-01'),
      author: 'test-user',
    };

    it('adds a new quiz', () => {
      store.dispatch(addQuiz(mockQuiz));
      
      const state = store.getState();
      expect(state.quiz.quizzes).toHaveLength(1);
      expect(state.quiz.quizzes[0]).toEqual(mockQuiz);
    });

    it('updates an existing quiz', () => {
      store.dispatch(addQuiz(mockQuiz));
      
      const updatedQuiz = { ...mockQuiz, title: 'Updated Quiz' };
      store.dispatch(updateQuiz(updatedQuiz));
      
      const state = store.getState();
      expect(state.quiz.quizzes[0].title).toBe('Updated Quiz');
    });

    it('deletes a quiz', () => {
      store.dispatch(addQuiz(mockQuiz));
      store.dispatch(deleteQuiz('quiz-1'));
      
      const state = store.getState();
      expect(state.quiz.quizzes).toHaveLength(0);
    });

    it('sets current quiz', () => {
      store.dispatch(setCurrentQuiz(mockQuiz));
      
      const state = store.getState();
      expect(state.quiz.currentQuiz).toEqual(mockQuiz);
    });
  });

  describe('Timer Management', () => {
    it('starts timer with correct time', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      
      const state = store.getState();
      expect(state.quiz.timer).toEqual({
        timeRemaining: 300,
        isRunning: true,
        isPaused: false,
        sectionId: undefined,
        questionId: undefined,
      });
    });

    it('starts timer with section and question IDs', () => {
      store.dispatch(startTimer({ 
        timeRemaining: 60, 
        sectionId: 'section-1', 
        questionId: 'question-1' 
      }));
      
      const state = store.getState();
      expect(state.quiz.timer.sectionId).toBe('section-1');
      expect(state.quiz.timer.questionId).toBe('question-1');
    });

    it('pauses timer', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(pauseTimer());
      
      const state = store.getState();
      expect(state.quiz.timer.isRunning).toBe(false);
      expect(state.quiz.timer.isPaused).toBe(true);
    });

    it('resumes timer', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(pauseTimer());
      store.dispatch(resumeTimer());
      
      const state = store.getState();
      expect(state.quiz.timer.isRunning).toBe(true);
      expect(state.quiz.timer.isPaused).toBe(false);
    });

    it('stops timer', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(stopTimer());
      
      const state = store.getState();
      expect(state.quiz.timer).toEqual({
        timeRemaining: 0,
        isRunning: false,
        isPaused: false,
      });
    });

    it('decrements timer when running', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(decrementTimer());
      
      const state = store.getState();
      expect(state.quiz.timer.timeRemaining).toBe(299);
    });

    it('does not decrement timer when paused', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(pauseTimer());
      store.dispatch(decrementTimer());
      
      const state = store.getState();
      expect(state.quiz.timer.timeRemaining).toBe(300);
    });

    it('does not decrement timer when not running', () => {
      store.dispatch(startTimer({ timeRemaining: 300 }));
      store.dispatch(stopTimer());
      store.dispatch(decrementTimer());
      
      const state = store.getState();
      expect(state.quiz.timer.timeRemaining).toBe(0);
    });
  });

  describe('User Progress', () => {
    const mockAttempt: QuizAttempt = {
      id: 'attempt-1',
      quizId: 'quiz-1',
      userId: 'user-1',
      answers: [],
      score: 80,
      totalPoints: 100,
      percentage: 80,
      timeSpent: 300,
      completedAt: new Date('2023-01-01'),
      passed: true,
    };

    const mockProgress: UserProgress = {
      userId: 'user-1',
      quizId: 'quiz-1',
      attempts: [mockAttempt],
      bestScore: 80,
      totalAttempts: 1,
      lastAttempt: new Date('2023-01-01'),
      averageTime: 300,
    };

    it('updates user progress', () => {
      store.dispatch(updateUserProgress(mockProgress));
      
      const state = store.getState();
      expect(state.quiz.userProgress).toHaveLength(1);
      expect(state.quiz.userProgress[0]).toEqual(mockProgress);
    });

    it('updates existing user progress', () => {
      store.dispatch(updateUserProgress(mockProgress));
      
      const updatedProgress = { ...mockProgress, bestScore: 90 };
      store.dispatch(updateUserProgress(updatedProgress));
      
      const state = store.getState();
      expect(state.quiz.userProgress[0].bestScore).toBe(90);
    });

    it('sets current attempt', () => {
      store.dispatch(setCurrentAttempt(mockAttempt));
      
      const state = store.getState();
      expect(state.quiz.currentAttempt).toEqual(mockAttempt);
    });
  });

  describe('Loading and Error States', () => {
    it('sets loading state', () => {
      store.dispatch(setLoading(true));
      
      const state = store.getState();
      expect(state.quiz.isLoading).toBe(true);
    });

    it('sets error state', () => {
      store.dispatch(setError('Something went wrong'));
      
      const state = store.getState();
      expect(state.quiz.error).toBe('Something went wrong');
    });

    it('clears error state', () => {
      store.dispatch(setError('Something went wrong'));
      store.dispatch(setError(undefined));
      
      const state = store.getState();
      expect(state.quiz.error).toBeUndefined();
    });
  });

  describe('Complex State Updates', () => {
    it('handles multiple actions in sequence', () => {
      const mockQuiz: Quiz = {
        id: 'quiz-1',
        title: 'Test Quiz',
        description: 'A test quiz',
        sections: [],
        settings: {
          randomizeQuestions: false,
          randomizeSections: false,
          showProgress: true,
          allowReview: true,
          passingScore: 70,
          maxAttempts: 3,
        },
        createdAt: new Date('2023-01-01'),
        updatedAt: new Date('2023-01-01'),
        author: 'test-user',
      };

      // Add quiz, set as current, start timer
      store.dispatch(addQuiz(mockQuiz));
      store.dispatch(setCurrentQuiz(mockQuiz));
      store.dispatch(startTimer({ timeRemaining: 300 }));
      
      const state = store.getState();
      expect(state.quiz.quizzes).toHaveLength(1);
      expect(state.quiz.currentQuiz).toEqual(mockQuiz);
      expect(state.quiz.timer.isRunning).toBe(true);
    });
  });
});
