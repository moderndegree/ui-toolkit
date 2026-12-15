import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from '../components';

describe('Checkbox', () => {
  it('E6: WHEN toggled THEN onChange receives the new checked boolean', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Subscribe" onChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Subscribe' });
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    expect(onChange.mock.calls.at(-1)?.[0]).toBe(true);
    expect(box).toBeChecked();
    await userEvent.click(box);
    expect(onChange.mock.calls.at(-1)?.[0]).toBe(false);
  });

  it('E6b: GIVEN checked WHEN toggled THEN state is controlled and onChange reports the new value', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox label="Subscribe" checked name="newsletter" onChange={onChange} />,
    );
    const box = screen.getByRole('checkbox', { name: 'Subscribe' });
    expect(box).toBeChecked();
    await userEvent.click(box);
    expect(onChange).toHaveBeenCalledWith(false);
    // Controlled: the prop still says checked, so the state holds.
    expect(box).toBeChecked();
  });
});