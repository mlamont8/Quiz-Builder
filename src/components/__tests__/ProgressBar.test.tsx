import React from 'react';
import { render, screen } from '@testing-library/react';
import ProgressBar from '../ProgressBar';

describe('ProgressBar Component', () => {
  it('renders progress bar with correct percentage', () => {
    render(<ProgressBar current={3} total={10} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    const progressFill = progressBar.querySelector('div');
    expect(progressFill).toHaveStyle('width: 30%');
  });

  it('renders progress bar with 0% when total is 0', () => {
    render(<ProgressBar current={5} total={0} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    const progressFill = progressBar.querySelector('div');
    expect(progressFill).toHaveStyle('width: 0%');
  });

  it('renders progress bar with 100% when current equals total', () => {
    render(<ProgressBar current={10} total={10} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    const progressFill = progressBar.querySelector('div');
    expect(progressFill).toHaveStyle('width: 100%');
  });

  it('displays current and total values', () => {
    render(<ProgressBar current={7} total={15} />);
    
    expect(screen.getByText('7/15')).toBeInTheDocument();
  });

  it('displays percentage completion', () => {
    render(<ProgressBar current={3} total={10} />);
    
    expect(screen.getByText('30% complete')).toBeInTheDocument();
  });

  it('displays custom label when provided', () => {
    render(<ProgressBar current={2} total={5} label="Step 2 of 5" />);
    
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <ProgressBar current={1} total={3} className="custom-class" />
    );
    
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('handles decimal percentages correctly', () => {
    render(<ProgressBar current={1} total={3} />);
    
    expect(screen.getByText('33% complete')).toBeInTheDocument();
  });

  it('handles large numbers correctly', () => {
    render(<ProgressBar current={999} total={1000} />);
    
    expect(screen.getByText('100% complete')).toBeInTheDocument();
    expect(screen.getByText('999/1000')).toBeInTheDocument();
  });

  it('renders without label when not provided', () => {
    render(<ProgressBar current={1} total={2} />);
    
    // Should not have the label section
    expect(screen.queryByText(/Step/)).not.toBeInTheDocument();
  });

  it('has correct accessibility attributes', () => {
    render(<ProgressBar current={3} total={10} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    expect(progressBar).toBeInTheDocument();
  });
});
