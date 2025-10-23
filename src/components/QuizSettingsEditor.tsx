import React from 'react';
import { Control } from 'react-hook-form';
import { Quiz } from '../types';

interface QuizSettingsEditorProps {
  control: Control<Quiz>;
}

const QuizSettingsEditor: React.FC<QuizSettingsEditorProps> = ({ control }) => {
  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Quiz Settings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Randomization Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Randomization</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Randomize Questions</label>
              <p className="text-xs text-gray-500">Shuffle questions within each section</p>
            </div>
            <input
              {...control.register('settings.randomizeQuestions')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Randomize Sections</label>
              <p className="text-xs text-gray-500">Shuffle the order of sections</p>
            </div>
            <input
              {...control.register('settings.randomizeSections')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
        </div>

        {/* Display Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Display Options</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Show Progress</label>
              <p className="text-xs text-gray-500">Display progress bar during quiz</p>
            </div>
            <input
              {...control.register('settings.showProgress')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Allow Review</label>
              <p className="text-xs text-gray-500">Let users review answers before submitting</p>
            </div>
            <input
              {...control.register('settings.allowReview')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
        </div>

        {/* Time and Scoring Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Time & Scoring</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Time Limit (minutes)
            </label>
            <input
              {...control.register('settings.timeLimit', { valueAsNumber: true })}
              type="number"
              min="0"
              className="input-field"
              placeholder="Optional - leave empty for no time limit"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Passing Score (%)
            </label>
            <input
              {...control.register('settings.passingScore', { valueAsNumber: true })}
              type="number"
              min="0"
              max="100"
              className="input-field"
              placeholder="70"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Attempts
            </label>
            <input
              {...control.register('settings.maxAttempts', { valueAsNumber: true })}
              type="number"
              min="1"
              className="input-field"
              placeholder="3"
            />
          </div>
        </div>

        {/* Additional Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Additional Settings</h3>
          
          <div className="text-sm text-gray-600">
            <p>More advanced settings can be added here, such as:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Question feedback timing</li>
              <li>Partial credit options</li>
              <li>Accessibility features</li>
              <li>Export options</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizSettingsEditor;
