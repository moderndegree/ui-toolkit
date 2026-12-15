import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from '../components';

describe('Switch', () => {
  it('E7: WHEN clicked THEN aria-checked flips true then false', async () => {
    render(<Switch label="Dark mode" />);
    const toggle = screen.getByRole('switch', { name: 'Dark mode' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('E7b: GIVEN checked WHEN toggled THEN state is controlled and onChange reports the new value', async () => {
    const onChange = vi.fn();
    render(<Switch label="Dark mode" checked onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Dark mode' });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(toggle);
    expect(onChange).toHaveBeenCalledWith(false);
    // Controlled: the prop still says checked, so the state holds.
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });
});