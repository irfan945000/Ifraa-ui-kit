import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';

describe('Input Component', () => {
  it('renders input with placeholder', () => {
    render(<Input placeholder="Enter username" />);
    expect(screen.getByPlaceholderText('Enter username')).toBeInTheDocument();
  });

  it('handles user input changes', () => {
    const handleChange = vi.fn();
    render(<Input placeholder="Email" onChange={handleChange} />);

    const input = screen.getByPlaceholderText('Email');
    fireEvent.change(input, { target: { value: 'test@example.com' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect((input as HTMLInputElement).value).toBe('test@example.com');
  });

  it('renders disabled input state correctly', () => {
    render(<Input placeholder="Disabled field" disabled />);
    const input = screen.getByPlaceholderText('Disabled field');
    expect(input).toBeDisabled();
  });

  it('renders start and end adornments', () => {
    render(
      <Input
        placeholder="Search"
        startAdornment={<span data-testid="search-icon">🔍</span>}
        endAdornment={<span data-testid="clear-icon">✖</span>}
      />
    );
    expect(screen.getByTestId('search-icon')).toBeInTheDocument();
    expect(screen.getByTestId('clear-icon')).toBeInTheDocument();
  });
});
