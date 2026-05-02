import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import QuizModal from './QuizModal';

const mockStage = {
  id: 'test-stage',
  title: 'Test Stage',
  quiz: [
    {
      question: 'What is the minimum voting age?',
      options: ['16', '18', '21', '25'],
      correctIndex: 1,
      explanation: 'The minimum voting age in India is 18 years.',
    },
    {
      question: 'Who conducts elections?',
      options: ['Supreme Court', 'ECI', 'Parliament', 'President'],
      correctIndex: 1,
      explanation: 'ECI conducts all elections.',
    },
    {
      question: 'What is Form 6?',
      options: ['Tax form', 'Voter registration', 'Passport', 'Aadhaar'],
      correctIndex: 1,
      explanation: 'Form 6 is for voter registration.',
    },
  ],
};

describe('QuizModal', () => {
  it('renders the first question on mount', () => {
    const onClose = vi.fn();
    render(<QuizModal stage={mockStage} onClose={onClose} />);

    expect(screen.getByText('What is the minimum voting age?')).toBeInTheDocument();
    expect(screen.getByText('Test Stage Quiz')).toBeInTheDocument();
  });

  it('shows all options for the current question', () => {
    const onClose = vi.fn();
    render(<QuizModal stage={mockStage} onClose={onClose} />);

    expect(screen.getByText('16')).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('21')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
  });

  it('calls onClose when cancel is clicked', () => {
    const onClose = vi.fn();
    render(<QuizModal stage={mockStage} onClose={onClose} />);

    fireEvent.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows the confirm button as disabled until an option is selected', () => {
    const onClose = vi.fn();
    render(<QuizModal stage={mockStage} onClose={onClose} />);

    const confirmBtn = screen.getByText('Confirm Answer');
    expect(confirmBtn).toBeDisabled();

    // Select an option
    fireEvent.click(screen.getByText('18'));
    expect(confirmBtn).not.toBeDisabled();
  });
});
