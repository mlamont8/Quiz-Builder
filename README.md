# Quiz Builder

A comprehensive quiz builder application built with React, Redux, TypeScript, and React Hook Form. Create timed quizzes with randomized questions and track user progress.

## Features

- **Quiz Creation**: Build quizzes with multiple sections and various question types
- **Question Types**: Multiple choice, true/false, text input, and number input
- **Timed Sections**: Set time limits for individual sections or the entire quiz
- **Question Randomization**: Randomize questions within sections or entire quiz
- **Progress Tracking**: Real-time progress indicators and completion tracking
- **Results & Analytics**: Detailed results with explanations and performance metrics
- **Responsive Design**: Modern, mobile-friendly interface

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **React Hook Form** - Form handling
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd quiz-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Usage

### Creating a Quiz

1. Navigate to the Dashboard
2. Click "Create New Quiz"
3. Fill in quiz information (title, description)
4. Add sections and questions
5. Configure quiz settings (randomization, time limits, etc.)
6. Save your quiz

### Taking a Quiz

1. Select a quiz from the Dashboard
2. Answer questions within the time limit
3. Use the progress bar to track completion
4. Submit when finished
5. Review detailed results

### Question Types

- **Multiple Choice**: Select one correct answer from multiple options
- **True/False**: Choose between true or false
- **Text Input**: Type a text answer
- **Number Input**: Enter a numeric value

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Timer.tsx       # Countdown timer
│   ├── ProgressBar.tsx # Progress indicator
│   ├── QuestionDisplay.tsx # Question rendering
│   ├── QuestionEditor.tsx # Question creation
│   ├── SectionEditor.tsx # Section management
│   └── QuizSettingsEditor.tsx # Settings panel
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── QuizBuilder.tsx # Quiz creation
│   ├── QuizTaker.tsx   # Quiz taking
│   └── QuizResults.tsx # Results display
├── store/              # Redux store
│   ├── index.ts        # Store configuration
│   ├── quizSlice.ts    # Quiz state management
│   └── hooks.ts        # Typed hooks
├── types/              # TypeScript definitions
│   └── index.ts        # Type definitions
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
