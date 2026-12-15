import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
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

  it('E5c: GIVEN error WHEN rendered THEN aria-describedby points at the message, preserves caller descriptions, and the error is a live region', () => {
    render(
      <Input label="Name" error="Name is required" aria-describedby="hint-id" />,
    );
    const input = screen.getByLabelText('Name');
    const error = screen.getByText('Name is required');
    // Caller's description preserved, error id appended — neither wipes the
    // other, and a later {...rest} spread can't wipe the error wiring.
    expect(input).toHaveAttribute('aria-describedby', `hint-id ${error.id}`);
    // The message is announced when it appears.
    expect(error).toHaveAttribute('role', 'alert');
  });

  it('E5b: GIVEN controlled value WHEN typed THEN onChange receives a native event and the field updates', async () => {
    const onChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState('');
      return (
        <Input
          label="Email"
          value={value}
          onChange={(e) => {
            onChange(e);
            setValue(e.target.value);
          }}
        />
      );
    }
    render(<Controlled />);
    const input = screen.getByLabelText('Email');
    await userEvent.type(input, 'hi@x.dev');
    expect(input).toHaveValue('hi@x.dev');
    const event = onChange.mock.calls.at(-1)?.[0] as {
      target: EventTarget;
      nativeEvent?: unknown;
    };
    expect(event.target).toBe(input);
    expect(event.nativeEvent).toBeDefined();
  });
});