import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from '../components';

const tabs = [
  { id: 'one', label: 'Alpha', content: <p>Alpha panel</p> },
  { id: 'two', label: 'Beta', content: <p>Beta panel</p> },
];

describe('Tabs', () => {
  it('E8: WHEN a tab is clicked THEN its panel shows, the other hides, aria-selected moves', async () => {
    render(<Tabs tabs={tabs} />);
    const beta = screen.getByRole('tab', { name: 'Beta' });
    expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByText('Alpha panel')).toBeVisible();
    expect(screen.queryByText('Beta panel')).not.toBeInTheDocument();

    await userEvent.click(beta);
    expect(beta).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    expect(screen.getByText('Beta panel')).toBeVisible();
    expect(screen.queryByText('Alpha panel')).not.toBeInTheDocument();
  });

  it('E9: WHEN ArrowRight is pressed on a focused tab THEN focus moves to the next tab', async () => {
    render(<Tabs tabs={tabs} />);
    const alpha = screen.getByRole('tab', { name: 'Alpha' });
    alpha.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Beta' })).toHaveFocus();
  });
});