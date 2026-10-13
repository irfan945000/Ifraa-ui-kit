import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Radio } from './Radio';

describe('Radio Component', () => {
  it('renders radio label and triggers change event', () => {
    const handleChange = vi.fn();
    render(<Radio label="Option 1" onChange={handleChange} />);

    expect(screen.getByText('Option 1')).toBeInTheDocument();
    const radio = screen.getByRole('radio');
    fireEvent.click(radio);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
