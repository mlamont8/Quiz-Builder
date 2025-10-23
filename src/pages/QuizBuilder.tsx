import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addQuiz, updateQuiz, setCurrentQuiz } from '../store/quizSlice';
import { Quiz, QuizSection, Question, QuizSettings } from '../types';
import QuestionEditor from '../components/QuestionEditor';
import SectionEditor from '../components/SectionEditor';
import QuizSettingsEditor from '../components/QuizSettingsEditor';
import { Save, Eye, Plus } from 'lucide-react';

const QuizBuilder: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { quizzes } = useAppSelector((state) => state.quiz);
  
  const [activeTab, setActiveTab] = useState<'sections' | 'settings' | 'preview'>('sections');
  
  const isEditing = Boolean(id);
  const existingQuiz = isEditing ? quizzes.find(q => q.id === id) : null;

  const { control, handleSubmit, watch, setValue, formState: { errors } } = useForm<Quiz>({
    defaultValues: existingQuiz || {
      id: '',
      title: '',
      description: '',
      sections: [],
      settings: {
        randomizeQuestions: false,
        randomizeSections: false,
        showProgress: true,
        allowReview: true,
        passingScore: 70,
        maxAttempts: 3,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      author: 'current-user',
    },
  });

  const { fields: sections, append: appendSection, remove: removeSection } = useFieldArray({
    control,
    name: 'sections',
  });

  useEffect(() => {
    if (existingQuiz) {
      setValue('title', existingQuiz.title);
      setValue('description', existingQuiz.description);
      setValue('sections', existingQuiz.sections);
      setValue('settings', existingQuiz.settings);
    }
  }, [existingQuiz, setValue]);

  const onSubmit = (data: Quiz) => {
    const quizData: Quiz = {
      ...data,
      id: existingQuiz?.id || `quiz-${Date.now()}`,
      updatedAt: new Date(),
    };

    if (isEditing) {
      dispatch(updateQuiz(quizData));
    } else {
      dispatch(addQuiz(quizData));
    }

    navigate('/');
  };

  const addNewSection = () => {
    const newSection: QuizSection = {
      id: `section-${Date.now()}`,
      title: 'New Section',
      description: '',
      questions: [],
      order: sections.length,
    };
    appendSection(newSection);
  };

  const previewQuiz = () => {
    const formData = watch();
    dispatch(setCurrentQuiz(formData));
    navigate(`/quiz/${formData.id}`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Edit Quiz' : 'Create New Quiz'}
        </h1>
        <p className="mt-2 text-gray-600">
          Build your quiz with sections, questions, and custom settings.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Quiz Info */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quiz Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quiz Title *
              </label>
              <input
                {...control.register('title', { required: 'Title is required' })}
                className="input-field"
                placeholder="Enter quiz title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                {...control.register('description')}
                className="input-field"
                rows={3}
                placeholder="Enter quiz description"
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'sections', label: 'Sections & Questions' },
              { id: 'settings', label: 'Settings' },
              { id: 'preview', label: 'Preview' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'sections' && (
          <div className="space-y-6">
            {sections.map((section, sectionIndex) => (
              <SectionEditor
                key={section.id}
                sectionIndex={sectionIndex}
                control={control}
                onRemove={() => removeSection(sectionIndex)}
              />
            ))}
            
            <button
              type="button"
              onClick={addNewSection}
              className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors"
            >
              <Plus className="mx-auto h-8 w-8 text-gray-400" />
              <p className="mt-2 text-sm text-gray-600">Add New Section</p>
            </button>
          </div>
        )}

        {activeTab === 'settings' && (
          <QuizSettingsEditor control={control} />
        )}

        {activeTab === 'preview' && (
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quiz Preview</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium">{watch('title')}</h3>
                {watch('description') && (
                  <p className="text-gray-600 mt-1">{watch('description')}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">Sections:</h4>
                {watch('sections')?.map((section, index) => (
                  <div key={section.id} className="pl-4 border-l-2 border-gray-200">
                    <p className="font-medium">{section.title}</p>
                    <p className="text-sm text-gray-600">
                      {section.questions?.length || 0} questions
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={previewQuiz}
            className="btn-secondary flex items-center space-x-2"
          >
            <Eye className="h-4 w-4" />
            <span>Preview Quiz</span>
          </button>
          
          <button
            type="submit"
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{isEditing ? 'Update Quiz' : 'Create Quiz'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuizBuilder;
