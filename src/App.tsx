import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import QuizBuilder from './pages/QuizBuilder';
import QuizTaker from './pages/QuizTaker';
import QuizResults from './pages/QuizResults';
import './index.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/builder" element={<QuizBuilder />} />
            <Route path="/builder/:id" element={<QuizBuilder />} />
            <Route path="/quiz/:id" element={<QuizTaker />} />
            <Route path="/results/:attemptId" element={<QuizResults />} />
          </Routes>
        </Layout>
      </Router>
    </Provider>
  );
}

export default App;
