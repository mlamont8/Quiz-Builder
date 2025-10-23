import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import quizReducer from '../store/quizSlice';
import { RootState } from '../store';

// Create a test store
export const createTestStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: {
      quiz: quizReducer,
    },
    preloadedState,
  });
};

// Custom render function that includes providers
const AllTheProviders = ({ children, store }: { children: React.ReactNode; store?: any }) => {
  const testStore = store || createTestStore();
  
  return (
    <Provider store={testStore}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </Provider>
  );
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'> & { store?: any }
) => render(ui, { wrapper: (props) => <AllTheProviders {...props} store={options?.store} />, ...options });

export * from '@testing-library/react';
export { customRender as render };
