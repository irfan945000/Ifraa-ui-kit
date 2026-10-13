import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar Component', () => {
  it('renders initials when no image src is provided', () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders status dot when status prop is passed', () => {
    render(<Avatar name="Alex Smith" status="online" />);
    expect(screen.getByTestId('avatar-status')).toBeInTheDocument();
  });
});
