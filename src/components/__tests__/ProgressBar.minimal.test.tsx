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

  it('displays current and total values', () => {
    render(<ProgressBar current={7} total={15} />);
    
    expect(screen.getByText('7/15')).toBeInTheDocument();
  });

  it('displays percentage completion', () => {
    render(<ProgressBar current={3} total={10} />);
    
    expect(screen.getByText('30% complete')).toBeInTheDocument();
  });

  it('handles edge cases (zero total)', () => {
    render(<ProgressBar current={5} total={0} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    const progressFill = progressBar.querySelector('div');
    expect(progressFill).toHaveStyle('width: 0%');
  });

  it('has correct accessibility attributes', () => {
    render(<ProgressBar current={3} total={10} />);
    
    const progressBar = screen.getByRole('progressbar', { hidden: true });
    expect(progressBar).toHaveAttribute('aria-valuenow', '3');
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '10');
  });
});
