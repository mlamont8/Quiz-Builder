import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Timer from '../Timer';
import quizReducer from '../../store/quizSlice';
import { RootState } from '../../store';

// Mock timers
jest.useFakeTimers();

const createTestStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: {
      quiz: quizReducer,
    },
    preloadedState,
  });
};

const renderWithStore = (component: React.ReactElement, store?: any) => {
  const testStore = store || createTestStore();
  return render(
    <Provider store={testStore}>
      {component}
    </Provider>
  );
};

describe('Timer Component', () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.useFakeTimers();
  });

  it('renders timer with correct time format', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 3661, // 1 hour, 1 minute, 1 second
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer />, store);
    
    expect(screen.getByText('1:01:01')).toBeInTheDocument();
  });

  it('renders timer with minutes and seconds format', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 125, // 2 minutes, 5 seconds
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer />, store);
    
    expect(screen.getByText('2:05')).toBeInTheDocument();
  });

  it('does not render when time is 0', () => {
    const store = createTestStore({
      quiz: {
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
      },
    });

    const { container } = renderWithStore(<Timer />, store);
    
    expect(container.firstChild).toBeNull();
  });

  it('changes color when time is low', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 30, // Less than 60 seconds
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer />, store);
    
    const timerElement = screen.getByText('0:30');
    expect(timerElement).toHaveClass('text-red-600');
  });

  it('changes color when time is warning level', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 180, // Less than 300 seconds
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer />, store);
    
    const timerElement = screen.getByText('3:00');
    expect(timerElement).toHaveClass('text-yellow-600');
  });

  it('calls onTimeUp when timer reaches zero', () => {
    const onTimeUp = jest.fn();
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 1,
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer onTimeUp={onTimeUp} />, store);
    
    // Fast-forward time by 1 second
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(onTimeUp).toHaveBeenCalledTimes(1);
  });

  it('does not call onTimeUp when timer is paused', () => {
    const onTimeUp = jest.fn();
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 10,
          isRunning: false,
          isPaused: true,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    renderWithStore(<Timer onTimeUp={onTimeUp} />, store);
    
    // Fast-forward time
    act(() => {
      jest.advanceTimersByTime(15000);
    });

    expect(onTimeUp).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 60,
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    const { container } = renderWithStore(<Timer className="custom-class" />, store);
    
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('dispatches decrementTimer action every second', () => {
    const store = createTestStore({
      quiz: {
        quizzes: [],
        currentQuiz: undefined,
        currentAttempt: undefined,
        timer: {
          timeRemaining: 5,
          isRunning: true,
          isPaused: false,
        },
        userProgress: [],
        isLoading: false,
        error: undefined,
      },
    });

    const dispatchSpy = jest.spyOn(store, 'dispatch');
    
    renderWithStore(<Timer />, store);
    
    // Fast-forward time by 3 seconds
    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(dispatchSpy).toHaveBeenCalledTimes(3);
  });
});
