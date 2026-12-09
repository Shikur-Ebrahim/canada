import React, { useState, useEffect } from 'react';
import { Copy, Check, PhoneCall } from 'lucide-react';
import './App.css';

const ETHIOPIA_CONTACT = {
  name: 'Ethiopia',
  flag: '🇪🇹',
  code: '+251',
  displayNumber: '0932 91 20 20',
  rawCallNumber: '0932912020',
  whatsappNumber: '251932912020',
  telegramHandleOrPhone: '+251932912020',
  imoNumber: '251932912020',
};

const THEMES = [
  { id: 'white', label: 'White', dotColor: '#ffffff', dotBorder: '#cbd5e1' },
  { id: 'black', label: 'Black', dotColor: '#0a0a0a', dotBorder: '#404040' },
  { id: 'midnight', label: 'Navy', dotColor: '#0f172a', dotBorder: '#334155' },
  { id: 'soft', label: 'Mint', dotColor: '#dcfce7', dotBorder: '#86efac' },
];

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('theme');
    if (urlTheme && THEMES.some((t) => t.id === urlTheme)) {
      return urlTheme;
    }
    const saved = localStorage.getItem('contact_page_theme');
    if (saved && THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  }
  return 'white';
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    localStorage.setItem('contact_page_theme', theme);
  }, [theme]);

  const handleCopy = () => {
    navigator.clipboard.writeText(ETHIOPIA_CONTACT.rawCallNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImoClick = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = `imo://call?phone=${ETHIOPIA_CONTACT.imoNumber}`;
    } else {
      window.open('https://imo.im', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={`page-wrapper theme-${theme}`}>
      <main className="contact-card">
        {/* Top Bar: Status Indicator & Background Theme Options */}
        <div className="top-bar">
          <div className="status-badge">
            <span className="pulse-dot"></span>
            <span className="status-text">Available Now</span>
          </div>

          <div className="theme-switcher" role="group" aria-label="Background theme options">
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`theme-dot-btn ${theme === item.id ? 'active-theme' : ''}`}
                onClick={() => setTheme(item.id)}
                title={`${item.label} background`}
                aria-label={`${item.label} background`}
              >
                <span
                  className="theme-dot-swatch"
                  style={{
                    backgroundColor: item.dotColor,
                    borderColor: item.dotBorder,
                  }}
                />
                <span className="theme-dot-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Display Active Ethiopian Phone Number Box */}
        <section className="phone-display-box">
          <div className="phone-header">
            <span className="phone-tag">
              {ETHIOPIA_CONTACT.flag} {ETHIOPIA_CONTACT.name} ({ETHIOPIA_CONTACT.code})
            </span>
            <button
              type="button"
              className="copy-button"
              onClick={handleCopy}
              title="Copy Phone Number"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-green" />
                  <span className="text-green">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <div className="number-text">{ETHIOPIA_CONTACT.displayNumber}</div>
        </section>

        {/* Action Buttons Sections */}
        <div className="sections-stack">
          {/* Green Section: Call & WhatsApp */}
          <section className="channel-section section-green">
            <div className="action-buttons-group">
              {/* 1. Direct Call */}
              <a
                href={`tel:${ETHIOPIA_CONTACT.rawCallNumber}`}
                className="action-btn btn-call"
                id="call-button"
              >
                <div className="btn-icon-wrapper">
                  <PhoneCall size={22} className="btn-icon" />
                </div>
                <div className="btn-text-content">
                  <span className="btn-title">Direct Phone Call</span>
                  <span className="btn-subtitle">Tap to call instantly</span>
                </div>
                <span className="action-arrow">→</span>
              </a>

              {/* 2. WhatsApp */}
              <a
                href={`https://wa.me/${ETHIOPIA_CONTACT.whatsappNumber}?text=Hello%2C%20I%20would%20like%20to%20connect%20with%20you.`}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn btn-whatsapp"
                id="whatsapp-button"
              >
                <div className="btn-icon-wrapper">
                  <svg className="btn-icon brand-svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="btn-text-content">
                  <span className="btn-title">WhatsApp</span>
                  <span className="btn-subtitle">Message or call on WhatsApp</span>
                </div>
                <span className="action-arrow">→</span>
              </a>
            </div>
          </section>

          {/* Blue Section: Telegram & IMO */}
          <section className="channel-section section-blue">
            <div className="action-buttons-group">
              {/* 3. Telegram */}
              <a
                href={`https://t.me/${ETHIOPIA_CONTACT.telegramHandleOrPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn btn-telegram"
                id="telegram-button"
              >
                <div className="btn-icon-wrapper">
                  <svg className="btn-icon brand-svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.198 1.006.128.832.926z"/>
                  </svg>
                </div>
                <div className="btn-text-content">
                  <span className="btn-title">Telegram</span>
                  <span className="btn-subtitle">Chat instantly on Telegram</span>
                </div>
                <span className="action-arrow">→</span>
              </a>

              {/* 4. IMO */}
              <button
                type="button"
                onClick={handleImoClick}
                className="action-btn btn-imo"
                id="imo-button"
              >
                <div className="btn-icon-wrapper">
                  <svg className="btn-icon brand-svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
                    <path d="M8 8v8M12 8v8M16 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="btn-text-content">
                  <span className="btn-title">IMO</span>
                  <span className="btn-subtitle">Call or message via IMO</span>
                </div>
                <span className="action-arrow">→</span>
              </button>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <footer className="card-footer">
          <p className="guarantee-text">⚡ Fast response • 100% Direct Connection</p>
        </footer>
      </main>
    </div>
  );
}
