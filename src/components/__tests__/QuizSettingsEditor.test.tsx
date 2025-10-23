import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import QuizSettingsEditor from '../QuizSettingsEditor';
import { Quiz } from '../../types';

// Wrapper component to provide form context
const TestWrapper = ({ children }: { children: (props: { control: any }) => JSX.Element }) => {
  const { control } = useForm<Quiz>({
    defaultValues: {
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
      author: 'test-user',
    },
  });

  return (
    <div>
      {children({ control })}
    </div>
  );
};

describe('QuizSettingsEditor Component', () => {
  it('renders all setting sections', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByText('Randomization')).toBeInTheDocument();
    expect(screen.getByText('Display Options')).toBeInTheDocument();
    expect(screen.getByText('Time & Scoring')).toBeInTheDocument();
    expect(screen.getByText('Additional Settings')).toBeInTheDocument();
  });

  it('renders randomization settings', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByText('Randomize Questions')).toBeInTheDocument();
    expect(screen.getByText('Randomize Sections')).toBeInTheDocument();
    expect(screen.getByText('Shuffle questions within each section')).toBeInTheDocument();
    expect(screen.getByText('Shuffle the order of sections')).toBeInTheDocument();
  });

  it('renders display options', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByText('Show Progress')).toBeInTheDocument();
    expect(screen.getByText('Allow Review')).toBeInTheDocument();
    expect(screen.getByText('Display progress bar during quiz')).toBeInTheDocument();
    expect(screen.getByText('Let users review answers before submitting')).toBeInTheDocument();
  });

  it('renders time and scoring settings', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByText('Total Time Limit (minutes)')).toBeInTheDocument();
    expect(screen.getByText('Passing Score (%)')).toBeInTheDocument();
    expect(screen.getByText('Max Attempts')).toBeInTheDocument();
  });

  it('renders input fields with correct types', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const timeLimitInput = screen.getByPlaceholderText('Optional - leave empty for no time limit');
    const passingScoreInput = screen.getByPlaceholderText('70');
    const maxAttemptsInput = screen.getByPlaceholderText('3');

    expect(timeLimitInput).toHaveAttribute('type', 'number');
    expect(passingScoreInput).toHaveAttribute('type', 'number');
    expect(maxAttemptsInput).toHaveAttribute('type', 'number');
  });

  it('renders checkboxes for boolean settings', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(4); // randomizeQuestions, randomizeSections, showProgress, allowReview
  });

  it('has correct input attributes', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const timeLimitInput = screen.getByPlaceholderText('Optional - leave empty for no time limit');
    const passingScoreInput = screen.getByPlaceholderText('70');
    const maxAttemptsInput = screen.getByPlaceholderText('3');

    expect(timeLimitInput).toHaveAttribute('min', '0');
    expect(passingScoreInput).toHaveAttribute('min', '0');
    expect(passingScoreInput).toHaveAttribute('max', '100');
    expect(maxAttemptsInput).toHaveAttribute('min', '1');
  });

  it('has correct placeholders', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByPlaceholderText('Optional - leave empty for no time limit')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('70')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('3')).toBeInTheDocument();
  });

  it('renders additional settings section', () => {
    render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    expect(screen.getByText('More advanced settings can be added here, such as:')).toBeInTheDocument();
    expect(screen.getByText('Question feedback timing')).toBeInTheDocument();
    expect(screen.getByText('Partial credit options')).toBeInTheDocument();
    expect(screen.getByText('Accessibility features')).toBeInTheDocument();
    expect(screen.getByText('Export options')).toBeInTheDocument();
  });

  it('has proper styling classes', () => {
    const { container } = render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const cardElement = container.querySelector('.card');
    expect(cardElement).toBeInTheDocument();
  });

  it('renders with proper grid layout', () => {
    const { container } = render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toHaveClass('grid-cols-1', 'md:grid-cols-2');
  });

  it('has proper spacing between sections', () => {
    const { container } = render(
      <TestWrapper>
        {({ control }) => <QuizSettingsEditor control={control} />}
      </TestWrapper>
    );

    const sections = container.querySelectorAll('.space-y-4');
    expect(sections.length).toBeGreaterThan(0);
  });
});
