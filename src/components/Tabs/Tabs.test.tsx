import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Tabs } from './Tabs';

describe('Tabs Component', () => {
  const mockTabs = [
    { id: 'tab1', label: 'Overview' },
    { id: 'tab2', label: 'Settings' },
  ];

  it('renders tab labels and handles selection', () => {
    const handleTabChange = vi.fn();
    render(<Tabs tabs={mockTabs} activeTab="tab1" onTabChange={handleTabChange} />);

    expect(screen.getByText('Overview')).toBeInTheDocument();
    const settingsTab = screen.getByText('Settings');
    fireEvent.click(settingsTab);
    expect(handleTabChange).toHaveBeenCalledWith('tab2');
  });
});
