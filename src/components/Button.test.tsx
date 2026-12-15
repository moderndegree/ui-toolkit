import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../components';

describe('Button', () => {
  it('E1: WHEN clicked THEN onClick fires once', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('E2: GIVEN disabled WHEN clicked THEN onClick does not fire', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('E3: GIVEN loading WHEN rendered THEN aria-busy is "true"', () => {
    render(<Button loading>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
  });

  it('E3c: GIVEN loading WHEN pressed THEN the press is refused, aria-disabled is set, and focus is kept', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    // The SDK busy-button contract: aria-disabled (not native disabled),
    // so the button stays in the tab order and keeps focus.
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toBeEnabled();
    button.focus();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('E3b: WHEN clicked THEN onClick receives a real DOM event targeting the button', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    await userEvent.click(button);
    const event = onClick.mock.calls.at(-1)?.[0] as {
      target: EventTarget;
      nativeEvent?: unknown;
    };
    expect(event.target).toBe(button);
    expect(event.nativeEvent).toBeDefined();
  });
});