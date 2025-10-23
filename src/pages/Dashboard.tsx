import React from 'react';
import { useAppSelector } from '../store/hooks';
import { Link } from 'react-router-dom';
import { Plus, Clock, Users, BarChart3, BookOpen } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { quizzes } = useAppSelector((state) => state.quiz);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Link to="/builder" className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create New Quiz</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Quizzes</p>
              <p className="text-2xl font-semibold text-gray-900">{quizzes.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Attempts</p>
              <p className="text-2xl font-semibold text-gray-900">0</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg. Score</p>
              <p className="text-2xl font-semibold text-gray-900">0%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Quizzes</h2>
        {quizzes.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No quizzes yet</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating your first quiz.</p>
            <div className="mt-6">
              <Link to="/builder" className="btn-primary">
                Create Quiz
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-medium text-gray-900">{quiz.title}</h3>
                {quiz.description && (
                  <p className="mt-1 text-sm text-gray-500">{quiz.description}</p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {quiz.sections.length} section{quiz.sections.length !== 1 ? 's' : ''}
                  </span>
                  <div className="flex space-x-2">
                    <Link
                      to={`/quiz/${quiz.id}`}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Take Quiz
                    </Link>
                    <Link
                      to={`/builder/${quiz.id}`}
                      className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
