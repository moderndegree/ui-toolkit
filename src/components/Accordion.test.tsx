import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from '../components';

const items = [
  { id: 'a', title: 'Details', content: <p>Hidden facts</p> },
  { id: 'b', title: 'More', content: <p>More facts</p> },
];

describe('Accordion', () => {
  it('E10: WHEN a header is clicked THEN the region expands, a second click collapses it', async () => {
    render(<Accordion items={items} />);
    const header = screen.getByRole('button', { name: 'Details' });
    expect(header).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Hidden facts')).not.toBeInTheDocument();

    await userEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Hidden facts')).toBeVisible();

    await userEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Hidden facts')).not.toBeInTheDocument();
  });

  it('E10b: GIVEN the default (multiple) WHEN two headers are clicked THEN both stay open', async () => {
    render(<Accordion items={items} />);
    const details = screen.getByRole('button', { name: 'Details' });
    const more = screen.getByRole('button', { name: 'More' });

    await userEvent.click(details);
    await userEvent.click(more);

    expect(details).toHaveAttribute('aria-expanded', 'true');
    expect(more).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Hidden facts')).toBeVisible();
    expect(screen.getByText('More facts')).toBeVisible();
  });
});