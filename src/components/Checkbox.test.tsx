import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from '../components';

describe('Checkbox', () => {
  it('E6: WHEN toggled THEN onChange receives the new checked state', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Subscribe" onChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Subscribe' });
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    expect(onChange).toHaveBeenCalled();
    expect(onChange.mock.calls.at(-1)?.[0].target.checked).toBe(true);
    expect(box).toBeChecked();
    await userEvent.click(box);
    expect(onChange.mock.calls.at(-1)?.[0].target.checked).toBe(false);
  });

  it('E6b: the bridged event carries the control name/value and checked state', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox
        label="Subscribe"
        name="newsletter"
        value="yes"
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole('checkbox', { name: 'Subscribe' }));
    const { target } = onChange.mock.calls.at(-1)?.[0] as {
      target: { name?: string; value?: string; checked: boolean };
    };
    expect(target.name).toBe('newsletter');
    expect(target.value).toBe('yes');
    expect(target.checked).toBe(true);
  });
});