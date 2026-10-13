import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Alert } from './Alert';

describe('Alert Component', () => {
  it('renders alert message correctly', () => {
    render(<Alert severity="success">Success alert message</Alert>);
    expect(screen.getByText('Success alert message')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(
      <Alert severity="warning" onClose={handleClose}>
        Warning alert
      </Alert>
    );

    const closeBtn = screen.getByLabelText('Close alert');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
