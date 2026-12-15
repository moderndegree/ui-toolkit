import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from '../components';

describe('Modal', () => {
  it('E11: GIVEN open WHEN rendered THEN a dialog with aria-modal and the title exists; GIVEN closed THEN nothing renders', () => {
    const { rerender } = render(
      <Modal open title="Confirm" onClose={() => {}}>
        <p>Are you sure?</p>
      </Modal>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Are you sure?')).toBeVisible();

    rerender(
      <Modal open={false} title="Confirm" onClose={() => {}}>
        <p>Are you sure?</p>
      </Modal>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('E12: WHEN the close button is clicked THEN onClose fires', async () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Confirm" onClose={onClose}>
        <p>Are you sure?</p>
      </Modal>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('E12b: GIVEN open WHEN Escape is pressed with focus inside THEN onClose fires', async () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Confirm" onClose={onClose}>
        <p>Are you sure?</p>
      </Modal>,
    );
    // The SDK honors Escape only while focus is inside the dialog.
    screen.getByRole('button', { name: 'Close' }).focus();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('E12c: GIVEN open WHEN rendered THEN focus moves inside the dialog', async () => {
    render(
      <Modal open title="Confirm" onClose={() => {}}>
        <p>Are you sure?</p>
      </Modal>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    // The SDK applies initial focus as part of presenting the popup, so it
    // lands a tick after mount.
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );
  });
});