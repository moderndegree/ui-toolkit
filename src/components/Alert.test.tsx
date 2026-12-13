import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Alert } from '../components';

describe('Alert', () => {
  it('E13: GIVEN variant error THEN role is "alert"; GIVEN variant info THEN role is "status"', () => {
    render(<Alert variant="error">Something broke</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('Something broke');

    render(<Alert variant="info">Good to know</Alert>);
    expect(screen.getByRole('status')).toHaveTextContent('Good to know');
  });
});