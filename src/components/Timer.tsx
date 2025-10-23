import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { decrementTimer, stopTimer } from '../store/quizSlice';
import { Clock } from 'lucide-react';

interface TimerProps {
  onTimeUp?: () => void;
  className?: string;
}

const Timer: React.FC<TimerProps> = ({ onTimeUp, className = '' }) => {
  const dispatch = useAppDispatch();
  const { timeRemaining, isRunning } = useAppSelector((state) => state.quiz.timer);

  useEffect(() => {
    let interval: number;

    if (isRunning && timeRemaining > 0) {
      interval = window.setInterval(() => {
        dispatch(decrementTimer());
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      dispatch(stopTimer());
      onTimeUp?.();
    }

    return () => {
      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [isRunning, timeRemaining, dispatch, onTimeUp]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = (): string => {
    if (timeRemaining <= 60) return 'text-red-600';
    if (timeRemaining <= 300) return 'text-yellow-600';
    return 'text-gray-900';
  };

  if (timeRemaining === 0) {
    return null;
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Clock className="h-4 w-4 text-gray-500" />
      <span className={`font-mono text-lg font-semibold ${getTimeColor()}`}>
        {formatTime(timeRemaining)}
      </span>
    </div>
  );
};

export default Timer;
