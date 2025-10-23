import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { startTimer, stopTimer, setCurrentAttempt } from '../store/quizSlice';
import { Quiz, QuizAttempt, UserAnswer } from '../types';
import Timer from '../components/Timer';
import ProgressBar from '../components/ProgressBar';
import QuestionDisplay from '../components/QuestionDisplay';
import { ArrowLeft, ArrowRight, CheckCircle, Clock } from 'lucide-react';

const QuizTaker: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentQuiz, timer } = useAppSelector((state) => state.quiz);
  
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [startTime, setStartTime] = useState<Date>(new Date());
  const [isReviewMode, setIsReviewMode] = useState(false);

  const { control, handleSubmit, watch, setValue, getValues } = useForm();

  useEffect(() => {
    if (!currentQuiz) {
      navigate('/');
      return;
    }

    // Start quiz timer if there's a time limit
    if (currentQuiz.settings.timeLimit) {
      dispatch(startTimer({
        timeRemaining: currentQuiz.settings.timeLimit * 60,
      }));
    }

    setStartTime(new Date());
  }, [currentQuiz, dispatch, navigate]);

  const currentSection = currentQuiz?.sections[currentSectionIndex];
  const currentQuestion = currentSection?.questions[currentQuestionIndex];
  const totalQuestions = currentQuiz?.sections.reduce((sum, section) => sum + section.questions.length, 0) || 0;
  const answeredQuestions = answers.length;
  const progress = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;

  const handleTimeUp = () => {
    submitQuiz();
  };

  const handleAnswerChange = (questionId: string, answer: string | number | boolean) => {
    const existingAnswerIndex = answers.findIndex(a => a.questionId === questionId);
    const newAnswer: UserAnswer = {
      questionId,
      answer,
      timeSpent: 0, // This would be calculated based on time spent on question
      isCorrect: false, // This would be calculated when submitting
      timestamp: new Date(),
    };

    if (existingAnswerIndex >= 0) {
      const updatedAnswers = [...answers];
      updatedAnswers[existingAnswerIndex] = newAnswer;
      setAnswers(updatedAnswers);
    } else {
      setAnswers([...answers, newAnswer]);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentSection!.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentSectionIndex < currentQuiz!.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
      setCurrentQuestionIndex(0);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
      setCurrentQuestionIndex(currentQuiz!.sections[currentSectionIndex - 1].questions.length - 1);
    }
  };

  const submitQuiz = () => {
    const endTime = new Date();
    const totalTimeSpent = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

    // Calculate score
    let totalPoints = 0;
    let earnedPoints = 0;

    currentQuiz?.sections.forEach(section => {
      section.questions.forEach(question => {
        totalPoints += question.points;
        const userAnswer = answers.find(a => a.questionId === question.id);
        if (userAnswer && userAnswer.answer === question.correctAnswer) {
          earnedPoints += question.points;
        }
      });
    });

    const percentage = totalPoints > 0 ? (earnedPoints / totalPoints) * 100 : 0;
    const passed = percentage >= (currentQuiz?.settings.passingScore || 70);

    const attempt: QuizAttempt = {
      id: `attempt-${Date.now()}`,
      quizId: currentQuiz!.id,
      userId: 'current-user',
      answers,
      score: earnedPoints,
      totalPoints,
      percentage,
      timeSpent: totalTimeSpent,
      completedAt: endTime,
      passed,
    };

    dispatch(setCurrentAttempt(attempt));
    dispatch(stopTimer());
    navigate(`/results/${attempt.id}`);
  };

  const toggleReviewMode = () => {
    setIsReviewMode(!isReviewMode);
  };

  if (!currentQuiz || !currentSection || !currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  const isLastQuestion = currentSectionIndex === currentQuiz.sections.length - 1 && 
                       currentQuestionIndex === currentSection.questions.length - 1;
  const isFirstQuestion = currentSectionIndex === 0 && currentQuestionIndex === 0;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{currentQuiz.title}</h1>
              <p className="text-sm text-gray-600">
                Section {currentSectionIndex + 1} of {currentQuiz.sections.length}: {currentSection.title}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {timer.isRunning && <Timer onTimeUp={handleTimeUp} />}
              <button
                onClick={toggleReviewMode}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  isReviewMode 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Review Mode
              </button>
            </div>
          </div>
          
          {currentQuiz.settings.showProgress && (
            <div className="mt-4">
              <ProgressBar 
                current={answeredQuestions} 
                total={totalQuestions} 
                label={`Question ${currentQuestionIndex + 1} of ${currentSection.questions.length}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Question Content */}
      <div className="px-6 py-8">
        <QuestionDisplay
          question={currentQuestion}
          sectionIndex={currentSectionIndex}
          questionIndex={currentQuestionIndex}
          onAnswerChange={handleAnswerChange}
          currentAnswer={answers.find(a => a.questionId === currentQuestion.id)?.answer}
          isReviewMode={isReviewMode}
        />
      </div>

      {/* Navigation */}
      <div className="bg-white border-t border-gray-200 sticky bottom-0">
        <div className="px-6 py-4 flex items-center justify-between">
          <button
            onClick={previousQuestion}
            disabled={isFirstQuestion}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium ${
              isFirstQuestion
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {answeredQuestions} of {totalQuestions} answered
            </span>
            {answeredQuestions === totalQuestions && (
              <CheckCircle className="h-5 w-5 text-green-600" />
            )}
          </div>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit(submitQuiz)}
              className="btn-primary flex items-center space-x-2"
            >
              <CheckCircle className="h-4 w-4" />
              <span>Submit Quiz</span>
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="btn-primary flex items-center space-x-2"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizTaker;
