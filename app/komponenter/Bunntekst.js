'use client';

import Link from 'next/link';

export default function Bunntekst() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(10, 10, 10, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: '36px 40px 20px 40px',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '28px',
        }}
      >
        {/* Kolonne 1: Logo og beskrivelse */}
        <div>
          <h3 style={{ color: '#ffffff', fontSize: '22px', fontWeight: 700, marginBottom: '10px', letterSpacing: '2px', fontFamily: 'var(--font-oswald), Impact, sans-serif', fontStyle: 'italic' }}>
            SG
          </h3>
          <p style={{ color: '#777', fontSize: '12px', lineHeight: '1.5' }}>
            Smeby Gym – Profesjonell personlig trening og coaching.
          </p>
        </div>

        {/* Kolonne 2: Snarveier */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>
            Snarveier
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Link href="/" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Hjem</Link>
            <Link href="/programmer" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Treningsprogrammer</Link>
            <Link href="/programmer/push" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s', paddingLeft: '10px' }}>└ Push</Link>
            <Link href="/programmer/pull" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s', paddingLeft: '10px' }}>└ Pull</Link>
            <Link href="/programmer/legs" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s', paddingLeft: '10px' }}>└ Legs</Link>
            <Link href="/kostholdsplaner/mann" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Kostholdsplaner</Link>
            <Link href="/om-meg" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Om meg</Link>
            <Link href="/tilbakemeldinger" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Tilbakemeldinger</Link>
            <Link href="/kontakt" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>Kontakt</Link>
          </div>
        </div>

        {/* Kolonne 3: Kontaktinformasjon */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>
            Kontakt
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <a href="mailto:stianpower@outlook.com" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>
              stianpower@outlook.com
            </a>
            <a href="tel:+4741485599" style={{ color: '#777', textDecoration: 'none', fontSize: '12px', transition: 'color 0.3s' }}>
              +47 414 85 599
            </a>
          </div>
        </div>

        {/* Kolonne 4: Sosiale medier */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>
            Følg meg
          </h4>
          <a
            href="https://www.instagram.com/smebygym?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#777',
              textDecoration: 'none',
              fontSize: '12px',
              transition: 'color 0.3s',
              padding: '6px 12px',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.05)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            @smebygym
          </a>
        </div>
      </div>

      {/* Bunntekst med rettigheter */}
      <div
        style={{
          marginTop: '28px',
          paddingTop: '14px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <p style={{ color: '#555', fontSize: '11px' }}>
          © 2026 Coach. Alle rettigheter reservert.
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span style={{ color: '#555', fontSize: '11px' }}>Personvern</span>
          <span style={{ color: '#555', fontSize: '11px' }}>Vilkår</span>
        </div>
      </div>
    </footer>
  );
}
