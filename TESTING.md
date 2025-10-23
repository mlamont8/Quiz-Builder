# Testing Guide

This project uses Jest and React Testing Library for comprehensive unit and integration testing.

## Test Structure

```
src/
├── components/
│   ├── __tests__/
│   │   ├── Timer.test.tsx
│   │   ├── ProgressBar.test.tsx
│   │   ├── QuestionDisplay.test.tsx
│   │   ├── Layout.test.tsx
│   │   └── QuizSettingsEditor.test.tsx
│   └── ...
├── store/
│   └── __tests__/
│       └── quizSlice.test.ts
├── test/
│   ├── setup.ts
│   └── test-utils.tsx
└── ...
```

## Running Tests

### All Tests
```bash
npm test
```

### Watch Mode (for development)
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:coverage
```

### CI Mode
```bash
npm run test:ci
```

## Test Categories

### Component Tests
- **Timer**: Tests timer functionality, countdown, color changes, and callbacks
- **ProgressBar**: Tests progress calculation, display, and styling
- **QuestionDisplay**: Tests question rendering, answer handling, and review mode
- **Layout**: Tests navigation, routing, and responsive design
- **QuizSettingsEditor**: Tests form controls and settings management

### Redux Store Tests
- **quizSlice**: Tests all Redux actions, reducers, and state management
- **Timer Management**: Tests timer state transitions and time tracking
- **Quiz Management**: Tests CRUD operations for quizzes
- **User Progress**: Tests progress tracking and analytics

## Test Utilities

### `test-utils.tsx`
Provides custom render function with Redux and Router providers for component testing.

### `setup.ts`
Configures Jest with testing-library/jest-dom matchers.

## Testing Patterns

### Component Testing
```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '../test/test-utils';

// Test component rendering
it('renders correctly', () => {
  render(<Component />);
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});

// Test user interactions
it('handles user input', async () => {
  const user = userEvent.setup();
  render(<Component />);
  
  await user.click(screen.getByRole('button'));
  expect(mockFunction).toHaveBeenCalled();
});
```

### Redux Testing
```typescript
import { configureStore } from '@reduxjs/toolkit';
import quizReducer, { addQuiz } from '../store/quizSlice';

it('handles quiz addition', () => {
  const store = configureStore({
    reducer: { quiz: quizReducer }
  });
  
  store.dispatch(addQuiz(mockQuiz));
  const state = store.getState();
  expect(state.quiz.quizzes).toHaveLength(1);
});
```

## Coverage Goals

- **Statements**: > 90%
- **Branches**: > 85%
- **Functions**: > 90%
- **Lines**: > 90%

## Mock Data

Test files include comprehensive mock data for:
- Quiz objects with various configurations
- Question objects with different types
- User progress and attempt data
- Redux state objects

## Best Practices

1. **Test Behavior, Not Implementation**: Focus on what the component does, not how it does it
2. **Use Semantic Queries**: Prefer `getByRole`, `getByLabelText` over `getByTestId`
3. **Test User Interactions**: Use `userEvent` for realistic user interactions
4. **Mock External Dependencies**: Mock timers, APIs, and external libraries
5. **Keep Tests Focused**: One test should verify one specific behavior
6. **Use Descriptive Names**: Test names should clearly describe what is being tested

## Debugging Tests

### Common Issues
- **Async Operations**: Use `await` and `act()` for async operations
- **Timer Mocks**: Use `jest.useFakeTimers()` for timer-related tests
- **Router Context**: Wrap components with `BrowserRouter` in tests
- **Redux State**: Use test store with preloaded state when needed

### Debug Commands
```bash
# Run specific test file
npm test Timer.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="Timer"

# Debug mode
npm test -- --verbose
```
