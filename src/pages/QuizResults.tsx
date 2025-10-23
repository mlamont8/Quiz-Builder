import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { CheckCircle, XCircle, Clock, BarChart3, RotateCcw } from 'lucide-react';

const QuizResults: React.FC = () => {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const { currentAttempt, currentQuiz } = useAppSelector((state) => state.quiz);

  if (!currentAttempt || !currentQuiz) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    return `${minutes}m ${secs}s`;
  };

  const correctAnswers = currentAttempt.answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = currentAttempt.answers.length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const getScoreColor = (percentage: number): string => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-blue-600';
    if (percentage >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (percentage: number): string => {
    if (percentage >= 90) return 'bg-green-100';
    if (percentage >= 70) return 'bg-blue-100';
    if (percentage >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
        <p className="text-gray-600">{currentQuiz.title}</p>
      </div>

      {/* Score Summary */}
      <div className="card">
        <div className="text-center space-y-4">
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${getScoreBgColor(currentAttempt.percentage)}`}>
            <span className={`text-3xl font-bold ${getScoreColor(currentAttempt.percentage)}`}>
              {Math.round(currentAttempt.percentage)}%
            </span>
          </div>
          
          <div>
            <h2 className={`text-2xl font-semibold ${getScoreColor(currentAttempt.percentage)}`}>
              {currentAttempt.passed ? 'Passed!' : 'Failed'}
            </h2>
            <p className="text-gray-600">
              {currentAttempt.passed 
                ? 'Congratulations! You passed the quiz.' 
                : `You need ${currentQuiz.settings.passingScore || 70}% to pass.`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{correctAnswers}</h3>
          <p className="text-gray-600">Correct Answers</p>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-3">
            <XCircle className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{incorrectAnswers}</h3>
          <p className="text-gray-600">Incorrect Answers</p>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3">
            <Clock className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatTime(currentAttempt.timeSpent)}</h3>
          <p className="text-gray-600">Time Spent</p>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Question Review</h3>
        <div className="space-y-4">
          {currentQuiz.sections.map((section, sectionIndex) => (
            <div key={section.id}>
              <h4 className="font-medium text-gray-900 mb-2">
                Section {sectionIndex + 1}: {section.title}
              </h4>
              <div className="space-y-2">
                {section.questions.map((question, questionIndex) => {
                  const userAnswer = currentAttempt.answers.find(a => a.questionId === question.id);
                  const isCorrect = userAnswer?.isCorrect || false;
                  
                  return (
                    <div
                      key={question.id}
                      className={`p-3 rounded-lg border ${
                        isCorrect 
                          ? 'border-green-200 bg-green-50' 
                          : 'border-red-200 bg-red-50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">
                            Q{questionIndex + 1}: {question.text}
                          </p>
                          <div className="mt-2 space-y-1">
                            <p className="text-sm text-gray-600">
                              <strong>Your Answer:</strong> {userAnswer?.answer?.toString() || 'Not answered'}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Correct Answer:</strong> {question.correctAnswer}
                            </p>
                            {question.explanation && (
                              <p className="text-sm text-gray-600">
                                <strong>Explanation:</strong> {question.explanation}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="ml-4">
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={() => navigate(`/quiz/${currentQuiz.id}`)}
          className="btn-primary flex items-center space-x-2"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Retake Quiz</span>
        </button>
        
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default QuizResults;
