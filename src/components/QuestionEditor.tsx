import React from 'react';
import { Control } from 'react-hook-form';
import { Quiz, Question } from '../types';
import { Trash2, Clock } from 'lucide-react';

interface QuestionEditorProps {
  sectionIndex: number;
  questionIndex: number;
  control: Control<Quiz>;
  onRemove: () => void;
}

const QuestionEditor: React.FC<QuestionEditorProps> = ({
  sectionIndex,
  questionIndex,
  control,
  onRemove,
}) => {
  const questionPath = `sections.${sectionIndex}.questions.${questionIndex}`;

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <textarea
            {...control.register(`${questionPath}.text`)}
            className="w-full text-sm font-medium bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            placeholder="Enter your question here..."
            rows={2}
          />
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-600 hover:text-red-800 p-1 ml-2"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
          <select
            {...control.register(`${questionPath}.type`)}
            className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
          >
            <option value="multiple-choice">Multiple Choice</option>
            <option value="true-false">True/False</option>
            <option value="text">Text Answer</option>
            <option value="number">Number Answer</option>
          </select>
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Points</label>
          <input
            {...control.register(`${questionPath}.points`, { valueAsNumber: true })}
            type="number"
            min="1"
            className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Time Limit (sec)</label>
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3 text-gray-500" />
            <input
              {...control.register(`${questionPath}.timeLimit`, { valueAsNumber: true })}
              type="number"
              min="0"
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              placeholder="Optional"
            />
          </div>
        </div>
      </div>

      {/* Question-specific fields */}
      <QuestionTypeFields
        sectionIndex={sectionIndex}
        questionIndex={questionIndex}
        control={control}
      />

      <div className="mt-4">
        <label className="block text-xs font-medium text-gray-700 mb-1">Explanation (optional)</label>
        <textarea
          {...control.register(`${questionPath}.explanation`)}
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
          rows={2}
          placeholder="Explain why this is the correct answer..."
        />
      </div>
    </div>
  );
};

interface QuestionTypeFieldsProps {
  sectionIndex: number;
  questionIndex: number;
  control: Control<Quiz>;
}

const QuestionTypeFields: React.FC<QuestionTypeFieldsProps> = ({
  sectionIndex,
  questionIndex,
  control,
}) => {
  const questionPath = `sections.${sectionIndex}.questions.${questionIndex}`;

  return (
    <div className="space-y-3">
      {/* Multiple Choice Options */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">Answer Options</label>
        <div className="space-y-2">
          {[0, 1, 2, 3].map((optionIndex) => (
            <div key={optionIndex} className="flex items-center space-x-2">
              <input
                {...control.register(`${questionPath}.options.${optionIndex}`)}
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                placeholder={`Option ${optionIndex + 1}`}
              />
              <input
                {...control.register(`${questionPath}.correctAnswer`)}
                type="radio"
                value={optionIndex}
                className="text-blue-600"
              />
              <span className="text-xs text-gray-500">Correct</span>
            </div>
          ))}
        </div>
      </div>

      {/* True/False */}
      <div className="hidden">
        <label className="block text-xs font-medium text-gray-700 mb-2">Correct Answer</label>
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2">
            <input
              {...control.register(`${questionPath}.correctAnswer`)}
              type="radio"
              value="true"
              className="text-blue-600"
            />
            <span className="text-sm">True</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              {...control.register(`${questionPath}.correctAnswer`)}
              type="radio"
              value="false"
              className="text-blue-600"
            />
            <span className="text-sm">False</span>
          </label>
        </div>
      </div>

      {/* Text/Number Answer */}
      <div className="hidden">
        <label className="block text-xs font-medium text-gray-700 mb-1">Correct Answer</label>
        <input
          {...control.register(`${questionPath}.correctAnswer`)}
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
          placeholder="Enter the correct answer..."
        />
      </div>
    </div>
  );
};

export default QuestionEditor;
