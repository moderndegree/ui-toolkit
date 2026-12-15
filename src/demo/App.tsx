import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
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

/* ------------------------------------------------------------------ */
/* Deep-linking: the docs site embeds single components via            */
/* /demo/#<slug>. Unknown or empty hashes render the full sheet.       */
/* ------------------------------------------------------------------ */

const COMPONENT_SLUGS = [
  'button',
  'badge',
  'alert',
  'input',
  'checkbox',
  'switch',
  'tabs',
  'accordion',
  'modal',
  'card',
  'spinner',
  'progress-bar',
] as const;

type Slug = (typeof COMPONENT_SLUGS)[number];

const TITLES: Record<Slug, string> = {
  button: 'Button',
  badge: 'Badge',
  alert: 'Alert',
  input: 'Input',
  checkbox: 'Checkbox',
  switch: 'Switch',
  tabs: 'Tabs',
  accordion: 'Accordion',
  modal: 'Modal',
  card: 'Card',
  spinner: 'Spinner',
  'progress-bar': 'ProgressBar',
};

function readSlug(): Slug | null {
  const h = decodeURIComponent(window.location.hash).replace(/^#\/?/, '');
  return (COMPONENT_SLUGS as readonly string[]).includes(h) ? (h as Slug) : null;
}

function useHashSlug(): [Slug | null, () => void] {
  const [slug, setSlug] = useState<Slug | null>(() => readSlug());

  useEffect(() => {
    const onHash = () => setSlug(readSlug());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showAll = () => {
    window.history.pushState('', '', window.location.pathname);
    window.dispatchEvent(new Event('hashchange'));
  };

  return [slug, showAll];
}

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
  const [slug, showAll] = useHashSlug();
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [modalOpen, setModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(40);
  const [subscribed, setSubscribed] = useState(false);

  // Embedded in a docs iframe: strip the page chrome and report our
  // height to the parent so the preview frame fits its content.
  const embedded = typeof window !== 'undefined' && window.self !== window.top;
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!embedded) return;
    const el = rootRef.current;
    if (!el) return;
    const report = () => {
      window.parent.postMessage(
        {
          type: 'ui-toolkit-preview-height',
          height: Math.ceil(el.getBoundingClientRect().height),
        },
        '*',
      );
    };
    const observer = new ResizeObserver(report);
    observer.observe(el);
    report();
    return () => observer.disconnect();
  }, [embedded, slug]);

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

  // Which sections to render: everything, or just the deep-linked one.
  const show = (s: Slug) => slug === null || slug === s;

  return (
    <div
      ref={rootRef}
      className={embedded ? 'showcase showcase--embedded' : 'showcase'}
    >
      {!embedded && slug === null && (
        <header className="showcase__header">
          <div className="showcase__topline">
            <p className="showcase__kicker">Specimen sheet · live</p>
            <a className="showcase__back" href="../">
              ← Docs
            </a>
          </div>
          <h1>UI Toolkit</h1>
          <p>
            An accessible React component library. Every component below is live and
            interactive.
          </p>
        </header>
      )}

      {!embedded && slug !== null && (
        <header className="showcase__header showcase__header--compact">
          <a
            className="showcase__back"
            href="#"
            onClick={(e: MouseEvent) => {
              e.preventDefault();
              showAll();
            }}
          >
            ← All components
          </a>
          <a className="showcase__back showcase__back--docs" href="../">
            Docs ↗
          </a>
          <h1>{TITLES[slug]}</h1>
        </header>
      )}

      <main>
        {show('button') && (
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
        )}

        {show('badge') && (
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
        )}

        {show('alert') && (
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
        )}

        {show('input') && (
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
        )}

        {show('checkbox') && (
          <Section
            title="Checkbox"
            description="Checkbox with a programmatic label — reports state as a plain boolean."
          >
            <Checkbox
              label="Subscribe to the newsletter"
              checked={subscribed}
              onChange={setSubscribed}
            />
          </Section>
        )}

        {show('switch') && (
          <Section
            title="Switch"
            description="A toggle button with role=switch and live aria-checked state."
          >
            <Switch label="Enable notifications" />
          </Section>
        )}

        {show('tabs') && (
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
        )}

        {show('accordion') && (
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
        )}

        {show('modal') && (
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
        )}

        {show('card') && (
          <Section
            title="Card"
            description="A bordered surface with optional title and footer."
          >
            <Card title="Pro plan" footer={<Badge variant="success">Active</Badge>}>
              <p>$29 per month, billed annually.</p>
            </Card>
          </Section>
        )}

        {show('spinner') && (
          <Section
            title="Spinner"
            description="An indeterminate loading indicator exposed as role=status."
          >
            <div className="row">
              <Spinner label="Loading results" />
              <span>Loading results…</span>
            </div>
          </Section>
        )}

        {show('progress-bar') && (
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
        )}
      </main>

      {!embedded && slug === null && (
        <footer className="showcase__footer">
          <p>
            UI Toolkit · React 19 + TypeScript + Vite · MIT ·{' '}
            <a className="showcase__back" href="../">
              Back to docs
            </a>
          </p>
        </footer>
      )}
    </div>
  );
}