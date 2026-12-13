import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { axe } from 'vitest-axe';
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  ProgressBar,
  Spinner,
  Switch,
  Tabs,
} from '../components';

describe('accessibility sweep (E16)', () => {
  const cases: Array<[string, ReactNode]> = [
    ['Button', <Button>Save</Button>],
    ['Badge', <Badge>new</Badge>],
    ['Alert', <Alert variant="info">Heads up</Alert>],
    ['Card', <Card title="Card title">Card body</Card>],
    ['Input', <Input label="Email" error="Required" />],
    ['Checkbox', <Checkbox label="Subscribe" />],
    ['Switch', <Switch label="Dark mode" />],
    ['Tabs', <Tabs tabs={[{ id: 'a', label: 'A', content: <p>A</p> }, { id: 'b', label: 'B', content: <p>B</p> }]} />],
    ['Accordion', <Accordion items={[{ id: 'a', title: 'Details', content: <p>Facts</p> }]} />],
    ['Modal', <Modal open title="Confirm" onClose={() => {}}><p>Body</p></Modal>],
    ['Spinner', <Spinner label="Loading" />],
    ['ProgressBar', <ProgressBar value={40} />],
  ];

  it.each(cases)('E16: %s renders with zero axe violations', async (_name, ui) => {
    const { container } = render(<main>{ui}</main>);
    const results = await axe(container);
    expect(results.violations).toEqual([]);
  });
});