import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../components';

describe('Input', () => {
  it('E4: WHEN the user types in a labeled input THEN onChange fires with the typed value', async () => {
    const onChange = vi.fn();
    render(<Input label="Email" onChange={onChange} />);
    const input = screen.getByLabelText('Email');
    await userEvent.type(input, 'a@b.com');
    expect(onChange).toHaveBeenCalled();
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last.target.value).toBe('a@b.com');
  });

  it('E5: GIVEN error WHEN rendered THEN error text shows and aria-invalid is set; GIVEN no error THEN neither shows', async () => {
    const { rerender } = render(<Input label="Name" error="Name is required" />);
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');

    rerender(<Input label="Name" />);
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'false');
  });
});