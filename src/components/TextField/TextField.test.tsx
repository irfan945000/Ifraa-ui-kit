import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { TextField } from './TextField';

describe('TextField Component', () => {
  it('renders label and input correctly', () => {
    render(<TextField label="Full Name" placeholder="John Doe" />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
  });

  it('renders required indicator when required is true', () => {
    render(<TextField label="Email" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('displays helper text', () => {
    render(<TextField label="Password" helperText="Must be at least 8 characters" />);
    expect(screen.getByText('Must be at least 8 characters')).toBeInTheDocument();
  });

  it('displays error message when provided', () => {
    render(<TextField label="Username" errorMessage="Username is already taken" />);
    expect(screen.getByText('Username is already taken')).toBeInTheDocument();
  });

  it('handles input changes', () => {
    const handleChange = vi.fn();
    render(<TextField label="Bio" onChange={handleChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Hello world' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect((input as HTMLInputElement).value).toBe('Hello world');
  });
});
