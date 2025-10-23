import React from 'react';
import { Question } from '../types';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

interface QuestionDisplayProps {
  question: Question;
  sectionIndex: number;
  questionIndex: number;
  onAnswerChange: (questionId: string, answer: string | number | boolean) => void;
  currentAnswer?: string | number | boolean;
  isReviewMode?: boolean;
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  sectionIndex,
  questionIndex,
  onAnswerChange,
  currentAnswer,
  isReviewMode = false,
}) => {
  const isCorrect = currentAnswer === question.correctAnswer;
  const showAnswer = isReviewMode;

  const handleAnswerChange = (answer: string | number | boolean) => {
    onAnswerChange(question.id, answer);
  };

  const renderMultipleChoice = () => (
    <div className="space-y-3">
      {question.options?.map((option, index) => (
        <label
          key={index}
          className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
            currentAnswer === index
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          } ${
            showAnswer && index === question.correctAnswer
              ? 'border-green-500 bg-green-50'
              : ''
          }`}
        >
          <input
            type="radio"
            name={`question-${question.id}`}
            value={index}
            checked={currentAnswer === index}
            onChange={() => handleAnswerChange(index)}
            className="text-blue-600 focus:ring-blue-500"
            disabled={isReviewMode}
          />
          <span className="flex-1">{option}</span>
          {showAnswer && (
            <div className="flex items-center">
              {index === question.correctAnswer ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : currentAnswer === index ? (
                <XCircle className="h-5 w-5 text-red-600" />
              ) : null}
            </div>
          )}
        </label>
      ))}
    </div>
  );

  const renderTrueFalse = () => (
    <div className="space-y-3">
      {[true, false].map((value) => (
        <label
          key={value.toString()}
          className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
            currentAnswer === value
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          } ${
            showAnswer && value === question.correctAnswer
              ? 'border-green-500 bg-green-50'
              : ''
          }`}
        >
          <input
            type="radio"
            name={`question-${question.id}`}
            value={value.toString()}
            checked={currentAnswer === value}
            onChange={() => handleAnswerChange(value)}
            className="text-blue-600 focus:ring-blue-500"
            disabled={isReviewMode}
          />
          <span className="flex-1">{value ? 'True' : 'False'}</span>
          {showAnswer && (
            <div className="flex items-center">
              {value === question.correctAnswer ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : currentAnswer === value ? (
                <XCircle className="h-5 w-5 text-red-600" />
              ) : null}
            </div>
          )}
        </label>
      ))}
    </div>
  );

  const renderTextInput = () => (
    <div className="space-y-3">
      <input
        type="text"
        value={currentAnswer?.toString() || ''}
        onChange={(e) => handleAnswerChange(e.target.value)}
        className="input-field"
        placeholder="Enter your answer..."
        disabled={isReviewMode}
      />
      {showAnswer && (
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Correct Answer:</strong> {question.correctAnswer}
          </p>
          {isCorrect && <CheckCircle className="h-5 w-5 text-green-600 mt-2" />}
          {!isCorrect && currentAnswer && <XCircle className="h-5 w-5 text-red-600 mt-2" />}
        </div>
      )}
    </div>
  );

  const renderNumberInput = () => (
    <div className="space-y-3">
      <input
        type="number"
        value={currentAnswer?.toString() || ''}
        onChange={(e) => handleAnswerChange(parseFloat(e.target.value) || 0)}
        className="input-field"
        placeholder="Enter a number..."
        disabled={isReviewMode}
      />
      {showAnswer && (
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Correct Answer:</strong> {question.correctAnswer}
          </p>
          {isCorrect && <CheckCircle className="h-5 w-5 text-green-600 mt-2" />}
          {!isCorrect && currentAnswer && <XCircle className="h-5 w-5 text-red-600 mt-2" />}
        </div>
      )}
    </div>
  );

  const renderQuestionContent = () => {
    switch (question.type) {
      case 'multiple-choice':
        return renderMultipleChoice();
      case 'true-false':
        return renderTrueFalse();
      case 'text':
        return renderTextInput();
      case 'number':
        return renderNumberInput();
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded">
              Question {questionIndex + 1}
            </span>
            <span className="bg-gray-100 text-gray-800 text-sm font-medium px-2 py-1 rounded">
              {question.points} point{question.points !== 1 ? 's' : ''}
            </span>
            {question.timeLimit && (
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{question.timeLimit}s</span>
              </div>
            )}
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
            {question.text}
          </h2>
        </div>
      </div>

      {/* Question Content */}
      <div className="space-y-4">
        {renderQuestionContent()}
      </div>

      {/* Explanation */}
      {showAnswer && question.explanation && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
          <p className="text-blue-800">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionDisplay;
