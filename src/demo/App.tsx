import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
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

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="showcase__section" aria-labelledby={`h-${title}`}>
      <h2 id={`h-${title}`}>{title}</h2>
      <p className="showcase__description">{description}</p>
      <div className="showcase__demo">{children}</div>
    </section>
  );
}

export function App() {
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [modalOpen, setModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(40);
  const [subscribed, setSubscribed] = useState(false);

  const submitEmail = () => {
    setEmailError(email.includes('@') ? undefined : 'Enter a valid email address.');
  };

  // Demo upload simulation: track the timer so it can be stopped on
  // completion and on unmount (no leaked intervals).
  const uploadTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (uploadTimer.current !== null) clearInterval(uploadTimer.current);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100 && uploadTimer.current !== null) {
      clearInterval(uploadTimer.current);
      uploadTimer.current = null;
      setUploading(false);
    }
  }, [progress]);

  const startUpload = () => {
    if (uploadTimer.current !== null) clearInterval(uploadTimer.current);
    setUploading(true);
    setProgress(0);
    uploadTimer.current = setInterval(() => {
      setProgress((p) => Math.min(100, p + 10));
    }, 150);
  };

  return (
    <div className="showcase">
      <header className="showcase__header">
        <h1>UI Toolkit</h1>
        <p>
          An accessible React component library. Every component below is live and
          interactive.
        </p>
      </header>

      <main>
        <Section
          title="Button"
          description="Primary and secondary variants, plus a loading state that sets aria-busy."
        >
          <div className="row">
            <Button onClick={() => setSaved(true)}>Save changes</Button>
            <Button variant="secondary" onClick={() => setSaved(false)}>
              Cancel
            </Button>
            <Button disabled>Disabled</Button>
            <Button loading={uploading} onClick={startUpload}>
              {uploading ? 'Uploading…' : 'Upload'}
            </Button>
          </div>
          {saved ? (
            <p role="status" className="showcase__note">
              Saved!
            </p>
          ) : null}
        </Section>

        <Section
          title="Badge"
          description="Compact status labels in four variants."
        >
          <div className="row">
            <Badge>default</Badge>
            <Badge variant="success">success</Badge>
            <Badge variant="warning">warning</Badge>
            <Badge variant="danger">danger</Badge>
          </div>
        </Section>

        <Section
          title="Alert"
          description="Inline messages. Error and warning use role=alert; info and success use role=status."
        >
          <div className="stack">
            <Alert variant="info" title="Heads up">
              A new version is available.
            </Alert>
            <Alert variant="success" title="Done">
              Your changes were saved.
            </Alert>
            <Alert variant="warning" title="Careful">
              Your trial ends in 3 days.
            </Alert>
            <Alert variant="error" title="Something broke">
              We could not reach the server.
            </Alert>
          </div>
        </Section>

        <Section
          title="Input"
          description="Labeled text fields with optional error messaging wired through aria-invalid and aria-describedby."
        >
          <div className="stack">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              error={emailError}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button onClick={submitEmail}>Validate email</Button>
          </div>
        </Section>

        <Section
          title="Checkbox"
          description="Native checkbox with a programmatic label."
        >
          <Checkbox
            label="Subscribe to the newsletter"
            checked={subscribed}
            onChange={(e) => setSubscribed(e.target.checked)}
          />
        </Section>

        <Section
          title="Switch"
          description="A toggle button with role=switch and live aria-checked state."
        >
          <Switch label="Enable notifications" />
        </Section>

        <Section
          title="Tabs"
          description="Tabbed panels with roving tabindex and arrow-key navigation."
        >
          <Tabs
            tabs={[
              {
                id: 'overview',
                label: 'Overview',
                content: <p>Everything you need to know at a glance.</p>,
              },
              {
                id: 'details',
                label: 'Details',
                content: <p>The finer points, for the curious.</p>,
              },
              {
                id: 'history',
                label: 'History',
                content: <p>How we got here.</p>,
              },
            ]}
          />
        </Section>

        <Section
          title="Accordion"
          description="Expandable sections; multiple can be open at once."
        >
          <Accordion
            items={[
              {
                id: 'shipping',
                title: 'Shipping',
                content: <p>Orders ship within two business days.</p>,
              },
              {
                id: 'returns',
                title: 'Returns',
                content: <p>Returns are free within 30 days.</p>,
              },
            ]}
          />
        </Section>

        <Section
          title="Modal"
          description="A dialog with aria-modal, a labelled title, Escape-to-close and focus on open."
        >
          <Button onClick={() => setModalOpen(true)}>Open dialog</Button>
          <Modal
            open={modalOpen}
            title="Confirm deletion"
            onClose={() => setModalOpen(false)}
          >
            <p>This cannot be undone. Are you sure?</p>
            <div className="row">
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Keep it
              </Button>
              <Button onClick={() => setModalOpen(false)}>Delete</Button>
            </div>
          </Modal>
        </Section>

        <Section
          title="Card"
          description="A bordered surface with optional title and footer."
        >
          <Card title="Pro plan" footer={<Badge variant="success">Active</Badge>}>
            <p>$29 per month, billed annually.</p>
          </Card>
        </Section>

        <Section
          title="Spinner"
          description="An indeterminate loading indicator exposed as role=status."
        >
          <div className="row">
            <Spinner label="Loading results" />
            <span>Loading results…</span>
          </div>
        </Section>

        <Section
          title="ProgressBar"
          description="Determinate progress with aria-valuenow/min/max."
        >
          <div className="stack">
            <ProgressBar value={progress} label="Upload progress" />
            <div className="row">
              <Button variant="secondary" onClick={startUpload}>
                Restart upload
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <footer className="showcase__footer">
        <p>UI Toolkit · React 19 + TypeScript + Vite · MIT</p>
      </footer>
    </div>
  );
}
