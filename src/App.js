// import logo from './logo.svg';
import './App.css';
import './ModernUI.css';
import './mint-ui/mint.css';
import './mint-ui/mint-bootstrap-compat.css';
import './mint-ui/mint-compat.css';
import TextForm from './components/TextForm';
import React, { useState, useEffect } from 'react';
import Alert from './components/Alert';
import TextComparison from './components/TextComparison';
import UtilityTools from './components/UtilityTools';
import AppsList from './components/AppsList';
import {
  MintHeader,
  MintFooter,
  AdSlot,
  SponsorCard,
  // DonateCard, // Donate section temporarily disabled
  ToolGuide,
  CookieConsent,
  useMintTheme,
  MINT_CONFIG,
} from './mint-ui';

const GUIDE_SECTIONS = [
  {
    heading: 'What TextMint does',
    body: 'TextMint is a writing workbench for the small jobs that interrupt real work: counting words, changing case, removing duplicate lines, comparing two drafts and cleaning pasted text. Everything runs in your browser, so drafts, notes and client copy are never uploaded.',
  },
  {
    heading: 'Word, character and reading-time counts',
    body: 'Paste or type text into the editor and the counters update as you write. Word count is useful for essays, meta descriptions and assignment limits. Character count matters for titles, tweets and SMS. Reading time is an estimate based on 200–250 words per minute, which is a reasonable average for general content.',
  },
  {
    heading: 'Case conversion and cleaning',
    body: 'Use sentence case for headings and body copy, title case for article titles, and UPPER or lower case for labels and data normalisation. The cleaning tools remove extra spaces, blank lines and duplicate lines. Remove duplicates before sending a list to a developer or importing it into a spreadsheet, because hidden duplicates cause most merge and count errors.',
  },
  {
    heading: 'Comparing two pieces of text',
    body: 'The comparison view highlights additions and removals between two drafts. Paste the original on one side and the revised version on the other. It is useful for checking a client edit, verifying that a translation kept every paragraph, or confirming what changed between two versions of a contract summary. Always read the result rather than trusting a highlight alone.',
  },
  {
    heading: 'Privacy and local processing',
    body: 'Text is processed with JavaScript in your browser. We do not store your drafts on a server, and there is no account or document history in the cloud. Closing the tab clears the working text unless your browser restores form values. Avoid pasting passwords, API keys or personal data you would not put in a local text file.',
  },
  {
    heading: 'Practical writing workflow',
    body: 'Draft in the editor, run a duplicate-line check, then compare against the previous version before publishing. For SEO, keep titles under about 60 characters and meta descriptions under about 155. For social posts, check the character limit before pasting into the platform. Small checks prevent most formatting and truncation mistakes.',
  },
];

const GUIDE_FAQS = [
  {
    q: 'Is TextMint free?',
    a: 'Yes. The editor, counters, comparison tool and utility tools are free. The site may show clearly labelled ads or sponsor messages to cover hosting costs.',
  },
  {
    q: 'Is my text uploaded anywhere?',
    a: 'No. Text is processed in your browser. There is no server-side document store and no account.',
  },
  {
    q: 'Can I use it for client work?',
    a: 'Yes, for text you are allowed to handle. Because processing is local, the main risk is your own device and browser extensions, not our servers.',
  },
  {
    q: 'Does it work offline?',
    a: 'After the page has loaded once, the tools continue to work without a network connection in most browsers.',
  },
  {
    q: 'Which tool should I use for SEO copy?',
    a: 'Use the editor for word and character counts, then the comparison tool to review edits. Keep titles and descriptions within the limits shown by your CMS or SEO plugin.',
  },
];

function App() {
  const { theme, toggleTheme } = useMintTheme();
  const mode = theme;
  const [alert, setAlert] = useState(null);
  const normalizeAppPath = (value) => {
    const path = value || '/';
    const normalized = path.replace(/\/+$/, '');
    return normalized || '/';
  };

  const [activeTab, setActiveTab] = useState(() => {
    const path = normalizeAppPath(window.location.pathname);
    if (path === '/apps') return 'apps';
    return localStorage.getItem('activeTab') || 'textForm';
  });

  useEffect(() => {
    localStorage.setItem('activeTab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const target = activeTab === 'apps' ? '/apps' : '/';
    if (normalizeAppPath(window.location.pathname) !== target) {
      window.history.pushState({ activeTab }, '', target);
    }
  }, [activeTab]);

  useEffect(() => {
    const handlePopState = () => {
      const path = normalizeAppPath(window.location.pathname);
      setActiveTab(path === '/apps' ? 'apps' : (localStorage.getItem('activeTab') || 'textForm'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // SPA navigation: keep everything client-side (no full page reloads / 404s)
  const isAppsPage = activeTab === 'apps';

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showAlert('Document auto-saved!', 'success');
      }
      if ((e.ctrlKey || e.metaKey) && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault();
        const tabs = ['textForm', 'textComparison', 'utilityTools'];
        setActiveTab(tabs[parseInt(e.key) - 1]);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
  };

  const adClient = process.env.REACT_APP_ADSENSE_CLIENT_ID || '';
  const topAdSlot = process.env.REACT_APP_ADSENSE_TOP_SLOT || '';
  const midAdSlot = process.env.REACT_APP_ADSENSE_MID_SLOT || '';
  const textFormAdSlot = process.env.REACT_APP_ADSENSE_TEXTFORM_SLOT || '';
  const comparisonAdSlot = process.env.REACT_APP_ADSENSE_COMPARISON_SLOT || '';
  const toolsAdSlot = process.env.REACT_APP_ADSENSE_TOOLS_SLOT || '';

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'textForm':
        return <TextForm showAlert={showAlert} heading="Try TextMint — Advanced Text Analysis & Formatting Tools" mode={mode} adClient={adClient} adSlot={textFormAdSlot} />;
      case 'textComparison':
        return <TextComparison showAlert={showAlert} mode={mode} adClient={adClient} adSlot={comparisonAdSlot} />;
      case 'utilityTools':
        return <UtilityTools showAlert={showAlert} mode={mode} adClient={adClient} adSlot={toolsAdSlot} />;
      default:
        return <TextForm showAlert={showAlert} heading="Try TextMint — Advanced Text Analysis & Formatting Tools" mode={mode} adClient={adClient} adSlot={textFormAdSlot} />;
    }
  };

  const tabs = [
    { key: 'textForm', label: 'Text Editor' },
    { key: 'textComparison', label: 'Compare' },
    { key: 'utilityTools', label: 'Utilities' },
    { key: 'apps', label: 'All apps' },
  ];

  const navLinks = [
    ...tabs.map((tab) => ({
      label: tab.label,
      active: activeTab === tab.key,
      onClick: () => setActiveTab(tab.key),
    })),
    { label: 'Guide', href: '#guide' },
  ];

  return (
    <div className="mint-app">
      <a className="mint-skip-link" href="#main">Skip to content</a>

      <MintHeader
        brand="TextMint"
        tagline="Text & writing utilities"
        links={navLinks}
        homeHref="/"
        theme={mode}
        onToggleTheme={toggleTheme}
        actions={
          <a
            className="mint-btn mint-btn--secondary mint-btn--sm"
            href={MINT_CONFIG.suiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            All tools
          </a>
        }
      />

      <main className="mint-main" id="main">
        {/* Top AdSlot temporarily disabled
        <section className="mint-container" style={{ paddingTop: 22 }}>
          <AdSlot client={adClient} slot={topAdSlot} minHeight={90} />
        </section>
        */}

        {isAppsPage ? (
          <div className="mint-container" style={{ paddingTop: 22, paddingBottom: 28 }}>
            <div className="mint-card">
              <AppsList mode={mode} adClient={adClient} adSlot={midAdSlot} />
            </div>
          </div>
        ) : (
          <div className="mint-container" style={{ paddingTop: 22, paddingBottom: 28 }}>
            <header style={{ marginBottom: 20 }}>
              <span className="mint-eyebrow">Write &middot; clean &middot; compare</span>
              <h1 className="mint-h1" style={{ marginTop: 8 }}>TextMint</h1>
              <p className="mint-lead">
                Count words, change case, remove duplicates and compare drafts in your browser.
                No account, no upload, no document history on a server.
              </p>
              <div className="mint-row" style={{ marginTop: 14 }}>
                <span className="mint-badge mint-badge--success">Processed locally</span>
                <span className="mint-badge">Free</span>
                <span className="mint-badge mint-badge--violet">No sign-up</span>
              </div>
            </header>

            <Alert alert={alert} onDismiss={() => setAlert(null)} />

            <div className="mint-row" style={{ marginBottom: 18 }}>
              <div className="mint-tabs" role="tablist" aria-label="Text tools">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    className={`mint-tab${activeTab === tab.key ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tab-content">{renderActiveTab()}</div>

            {/* SponsorCard, DonateCard & Mid AdSlot temporarily disabled
            <section style={{ marginTop: 26 }}>
              <div className="mint-grid">
                <SponsorCard
                  title="Reach writers and developers"
                  description="TextMint is used for editing, SEO copy checks and data cleaning. A writing, grammar or productivity sponsor fits naturally here."
                  cta="Ask about placement"
                />
                <DonateCard />
              </div>
            </section>

            <AdSlot client={adClient} slot={midAdSlot} minHeight={250} style={{ marginTop: 22 }} />
            */}
          </div>
        )}

        <ToolGuide
          id="guide"
          eyebrow="Writing guide"
          title="Clean, count and compare text without uploading it"
          intro="TextMint handles the small text jobs that slow down writing and development work. This guide explains the counters, cleaning tools, comparison view and privacy model."
          sections={GUIDE_SECTIONS}
          faqs={GUIDE_FAQS}
          related={[
            { label: 'DevMint developer tools', href: 'https://devmint-tools.vercel.app/' },
            { label: 'TaskMint todo list', href: 'https://taskmint-tools.vercel.app/' },
            { label: 'PassGen password generator', href: 'https://passgen-tools.vercel.app/' },
          ]}
        />

        {/* Bottom AdSlot temporarily disabled
        <section className="mint-container" style={{ paddingBottom: 28 }}>
          <AdSlot client={adClient} slot={topAdSlot} minHeight={90} />
        </section>
        */}
      </main>

      <MintFooter
        brand="TextMint"
        description="A local-first text editor, counter, cleaner and comparison tool. Part of the Mint suite."
      />
      <CookieConsent />
    </div>
  );
}

export default App;
