import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from '../components';

describe('Spinner', () => {
  it('E14: WHEN rendered THEN role is "status" with the given accessible name', () => {
    render(<Spinner label="Loading results" />);
    expect(screen.getByRole('status', { name: 'Loading results' })).toBeInTheDocument();
  });
});