import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch Component', () => {
  it('renders switch label correctly', () => {
    render(<Switch label="Enable Notifications" />);
    expect(screen.getByText('Enable Notifications')).toBeInTheDocument();
  });

  it('triggers onChange when clicked', () => {
    const handleChange = vi.fn();
    render(<Switch label="Toggle" onChange={handleChange} />);

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
