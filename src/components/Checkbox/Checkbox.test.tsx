import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox Component', () => {
  it('renders label and handles checked toggle', () => {
    const handleChange = vi.fn();
    render(<Checkbox label="Accept Terms" onChange={handleChange} />);

    expect(screen.getByText('Accept Terms')).toBeInTheDocument();
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
