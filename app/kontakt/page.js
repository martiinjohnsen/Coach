'use client';

import Navigasjonsbar from '../komponenter/Navigasjonsbar';
import Bunntekst from '../komponenter/Bunntekst';

const knappBaseStil = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
  padding: '16px 32px',
  borderRadius: '12px',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.28)',
  borderTop: '1px solid rgba(255,255,255,0.45)',
  color: '#f0f0f0',
  textDecoration: 'none',
  fontSize: '16px',
  fontWeight: 500,
  fontFamily: 'var(--font-oswald), Impact, sans-serif',
  letterSpacing: '1px',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.25)',
};

const handleMouseEnter = (e) => {
  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.14) 100%)';
  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)';
  e.currentTarget.style.color = '#ffffff';
  e.currentTarget.style.transform = 'translateY(-1px)';
  e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 16px rgba(0,0,0,0.3), 0 0 12px rgba(255,255,255,0.08)';
};

const handleMouseLeave = (e) => {
  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)';
  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
  e.currentTarget.style.color = '#f0f0f0';
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.25)';
};

export default function Kontakt() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8e8e8 0%, #c4c4c4 30%, #3a3a3a 70%, #0a0a0a 100%)', display: 'flex', flexDirection: 'column' }}>
      <Navigasjonsbar />
      <main style={{ paddingTop: '96px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', flex: 1, paddingBottom: '60px' }}>
        <div style={{ textAlign: 'center', maxWidth: '500px', padding: '0 20px', width: '100%' }}>
          <h1 style={{ fontSize: '60px', fontWeight: 700, color: '#ffffff', marginBottom: '40px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic' }}>
            KONTAKT
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a
              href="mailto:stianpower@outlook.com"
              style={knappBaseStil}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              stianpower@outlook.com
            </a>
            <a
              href="tel:+4741485599"
              style={knappBaseStil}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              +47 414 85 599
            </a>
            <a
              href="https://www.instagram.com/smebygym?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              style={knappBaseStil}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
              @smebygym
            </a>
          </div>
        </div>
      </main>
      <Bunntekst />
    </div>
  );
}
