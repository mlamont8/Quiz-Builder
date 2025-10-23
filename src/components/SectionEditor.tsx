import React from 'react';
import { Control, useFieldArray } from 'react-hook-form';
import { Quiz, QuizSection } from '../types';
import QuestionEditor from './QuestionEditor';
import { Trash2, Plus, Clock } from 'lucide-react';

interface SectionEditorProps {
  sectionIndex: number;
  control: Control<Quiz>;
  onRemove: () => void;
}

const SectionEditor: React.FC<SectionEditorProps> = ({ sectionIndex, control, onRemove }) => {
  const { fields: questions, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.questions`,
  });

  const addNewQuestion = () => {
    const newQuestion = {
      id: `question-${Date.now()}`,
      text: '',
      type: 'multiple-choice' as const,
      options: ['', '', '', ''],
      correctAnswer: '',
      points: 1,
      explanation: '',
    };
    appendQuestion(newQuestion);
  };

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <input
            {...control.register(`sections.${sectionIndex}.title`)}
            className="text-lg font-semibold bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            placeholder="Section Title"
          />
          <textarea
            {...control.register(`sections.${sectionIndex}.description`)}
            className="w-full mt-2 text-sm text-gray-600 bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            placeholder="Section Description (optional)"
            rows={2}
          />
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-600 hover:text-red-800 p-1"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900">Questions ({questions.length})</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <input
                {...control.register(`sections.${sectionIndex}.timeLimit`, { valueAsNumber: true })}
                type="number"
                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
                placeholder="min"
              />
              <span className="text-sm text-gray-500">minutes</span>
            </div>
            <button
              type="button"
              onClick={addNewQuestion}
              className="btn-secondary flex items-center space-x-1 text-sm"
            >
              <Plus className="h-3 w-3" />
              <span>Add Question</span>
            </button>
          </div>
        </div>

        {questions.map((question, questionIndex) => (
          <QuestionEditor
            key={question.id}
            sectionIndex={sectionIndex}
            questionIndex={questionIndex}
            control={control}
            onRemove={() => removeQuestion(questionIndex)}
          />
        ))}

        {questions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No questions yet. Add your first question to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionEditor;
