'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

export default function Navigasjonsbar() {
  const [menyApen, setMenyApen] = useState(false);
  const [programApen, setProgramApen] = useState(false);
  const [kostApen, setKostApen] = useState(false);
  const [kostValg, setKostValg] = useState(null);
  const dropdownRef = useRef(null);
  const kostRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProgramApen(false);
      }
      if (kostRef.current && !kostRef.current.contains(e.target)) {
        setKostApen(false);
        setKostValg(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const knappStil = {
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)',
    color: '#f0f0f0',
    padding: '8px 20px',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    fontWeight: 500,
    fontSize: '14px',
    border: '1px solid rgba(255, 255, 255, 0.28)',
    borderTop: '1px solid rgba(255, 255, 255, 0.45)',
    textDecoration: 'none',
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    letterSpacing: '0.3px',
    cursor: 'pointer',
    position: 'relative',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.25)',
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.14) 100%)';
    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
    e.currentTarget.style.color = '#ffffff';
    e.currentTarget.style.transform = 'translateY(-1px)';
    e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 16px rgba(0,0,0,0.3), 0 0 12px rgba(255,255,255,0.08)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)';
    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.28)';
    e.currentTarget.style.color = '#f0f0f0';
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.25)';
  };

  const treningsprogrammer = [
    { navn: 'Push', lenke: '/programmer/push' },
    { navn: 'Pull', lenke: '/programmer/pull' },
    { navn: 'Legs', lenke: '/programmer/legs' },
  ];

  const kostKjonn = [
    {
      id: 'mann',
      label: 'Mann',
      alder: [
        { navn: '7\u201310 \u00e5r', lenke: '/kostholdsplaner/liten-gutt' },
        { navn: '11\u201317 \u00e5r', lenke: '/kostholdsplaner/gutt' },
        { navn: '18\u201325 \u00e5r', lenke: '/kostholdsplaner/mann' },
      ],
    },
    {
      id: 'dame',
      label: 'Dame',
      alder: [
        { navn: '7\u201310 \u00e5r', lenke: '/kostholdsplaner/liten-jente' },
        { navn: '11\u201317 \u00e5r', lenke: '/kostholdsplaner/jente' },
        { navn: '18\u201325 \u00e5r', lenke: '/kostholdsplaner/kvinne' },
      ],
    },
  ];

  const hoyremeny = [
    { navn: 'Om meg', lenke: '/om-meg' },
    { navn: 'Tilbakemeldinger', lenke: '/tilbakemeldinger' },
    { navn: 'Kontakt', lenke: '/kontakt' },
  ];

  const dropdownStyle = {
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    background: 'linear-gradient(160deg, rgba(60,60,60,0.75) 0%, rgba(20,20,20,0.85) 100%)',
    border: '1px solid rgba(255,255,255,0.18)',
    borderTop: '1px solid rgba(255,255,255,0.35)',
    borderRadius: '14px',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 12px 40px rgba(0,0,0,0.5)',
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        background: 'rgba(30, 30, 30, 0.65)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '64px',
          paddingLeft: '40px',
          paddingRight: '40px',
        }}
      >
        {/* Venstre side */}
        <div className="desktop-meny" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Link
            href="/"
            style={{ color: '#ffffff', fontWeight: 700, fontSize: '36px', textDecoration: 'none', letterSpacing: '3px', fontFamily: 'var(--font-oswald), Impact, sans-serif', marginRight: '16px', fontStyle: 'italic', transition: 'transform 0.2s ease, text-shadow 0.2s ease', display: 'inline-block' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.textShadow = '0 0 20px rgba(255,255,255,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.textShadow = 'none'; }}
          >
            SG
          </Link>

          {/* Treningsprogrammer dropdown */}
          <div ref={dropdownRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setProgramApen(!programApen)}
              style={{ ...knappStil, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px', fontWeight: 700, letterSpacing: '0.5px', padding: '9px 22px' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Treningsprogrammer
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.3s ease', transform: programApen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div style={{
              ...dropdownStyle,
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '10px',
              minWidth: '180px',
              overflow: 'hidden',
              maxHeight: programApen ? '300px' : '0px',
              opacity: programApen ? 1 : 0,
              transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease',
              pointerEvents: programApen ? 'auto' : 'none',
            }}>
              {treningsprogrammer.map((prog, i) => (
                <Link
                  key={prog.navn}
                  href={prog.lenke}
                  style={{ display: 'block', padding: '13px 22px', color: '#e8e8e8', textDecoration: 'none', fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '2px', fontStyle: 'italic', textAlign: 'center', borderBottom: i < treningsprogrammer.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none', transition: 'background 0.2s ease, color 0.2s ease' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#e8e8e8'; }}
                  onClick={() => setProgramApen(false)}
                >
                  {prog.navn}
                </Link>
              ))}
            </div>
          </div>

          {/* Kostholdsplaner 2-level dropdown */}
          <div ref={kostRef} style={{ position: 'relative' }}>
            <button
              onClick={() => { setKostApen(!kostApen); if (kostApen) setKostValg(null); }}
              style={{ ...knappStil, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px', fontWeight: 700, letterSpacing: '0.5px', padding: '9px 22px' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Kostholdsplaner
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.3s ease', transform: kostApen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* First level: Dame / Mann */}
            <div style={{
              ...dropdownStyle,
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '10px',
              minWidth: '160px',
              overflow: 'visible',
              maxHeight: kostApen ? '200px' : '0px',
              opacity: kostApen ? 1 : 0,
              transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease',
              pointerEvents: kostApen ? 'auto' : 'none',
            }}>
              {kostKjonn.map((kjonn, i) => (
                <div
                  key={kjonn.id}
                  style={{ position: 'relative' }}
                >
                  <div
                    onClick={() => setKostValg(kostValg === kjonn.id ? null : kjonn.id)}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.boxShadow = '0 0 12px rgba(255,255,255,0.06)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = kostValg === kjonn.id ? 'rgba(255,255,255,0.09)' : 'transparent'; e.currentTarget.style.color = kostValg === kjonn.id ? '#fff' : '#e8e8e8'; e.currentTarget.style.boxShadow = 'none'; }}
                    style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '13px 18px',
                    color: kostValg === kjonn.id ? '#fff' : '#e8e8e8',
                    fontSize: '15px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-oswald), Impact, sans-serif',
                    letterSpacing: '2px',
                    fontStyle: 'italic',
                    borderBottom: i < kostKjonn.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                    background: kostValg === kjonn.id ? 'rgba(255,255,255,0.09)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 0.2s, color 0.2s, box-shadow 0.2s',
                    userSelect: 'none',
                  }}>
                    {kjonn.label}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px', opacity: 0.6, transition: 'transform 0.2s', transform: kostValg === kjonn.id ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                      <polyline points="9 6 15 12 9 18" />
                    </svg>
                  </div>

                  {/* Second level: age flyout */}
                  <div style={{
                    ...dropdownStyle,
                    position: 'absolute',
                    top: 0,
                    left: 'calc(100% + 8px)',
                    minWidth: '130px',
                    overflow: 'hidden',
                    opacity: kostValg === kjonn.id ? 1 : 0,
                    pointerEvents: kostValg === kjonn.id ? 'auto' : 'none',
                    transition: 'opacity 0.2s ease',
                  }}>
                    {kjonn.alder.map((a, j) => (
                      <Link
                        key={a.lenke}
                        href={a.lenke}
                        style={{ display: 'block', padding: '12px 18px', color: '#e8e8e8', textDecoration: 'none', fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '1.5px', fontStyle: 'italic', textAlign: 'center', borderBottom: j < kjonn.alder.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none', transition: 'background 0.15s ease, color 0.15s ease', whiteSpace: 'nowrap' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#e8e8e8'; }}
                        onClick={() => { setKostApen(false); setKostValg(null); }}
                      >
                        {a.navn}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hoyre side */}
        <div className="desktop-meny" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {hoyremeny.map((el) => (
            <Link key={el.navn} href={el.lenke} style={knappStil} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              {el.navn}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/smebygym?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...knappStil, padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>

        {/* Mobil */}
        <div className="mobil-header" style={{ display: 'none', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: '#ffffff', fontWeight: 700, fontSize: '36px', textDecoration: 'none', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic' }}>
            SG
          </Link>
          <button onClick={() => setMenyApen(!menyApen)} style={{ color: 'white', fontSize: '28px', background: 'none', border: 'none', cursor: 'pointer' }}>
            {menyApen ? '\u2715' : '\u2630'}
          </button>
        </div>
      </div>

      {/* Mobil dropdown */}
      {menyApen && (
        <div className="mobil-dropdown" style={{ padding: '0 40px 20px 40px', display: 'none', flexDirection: 'column', gap: '8px' }}>
          <Link href="/" style={{ background: 'rgba(255,255,255,0.08)', color: '#e0e0e0', padding: '12px 20px', borderRadius: '10px', fontWeight: 500, border: '1px solid rgba(255,255,255,0.15)', textDecoration: 'none', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }} onClick={() => setMenyApen(false)}>
            Hjem
          </Link>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.15)', overflow: 'hidden' }}>
            <div style={{ color: '#e0e0e0', padding: '12px 20px', fontWeight: 500, fontFamily: 'Inter, system-ui, -apple-system, sans-serif', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Treningsprogrammer</div>
            {treningsprogrammer.map((prog) => (
              <Link key={prog.navn} href={prog.lenke} style={{ display: 'block', color: '#b0b0b0', padding: '10px 32px', textDecoration: 'none', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', fontSize: '14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }} onClick={() => setMenyApen(false)}>
                {prog.navn}
              </Link>
            ))}
          </div>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.15)', overflow: 'hidden' }}>
            <div style={{ color: '#e0e0e0', padding: '12px 20px', fontWeight: 500, fontFamily: 'Inter, system-ui, -apple-system, sans-serif', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Kostholdsplaner</div>
            {kostKjonn.flatMap(k => k.alder.map(a => ({ navn: k.label + ' ' + a.navn, lenke: a.lenke }))).map((item) => (
              <Link key={item.lenke} href={item.lenke} style={{ display: 'block', color: '#b0b0b0', padding: '10px 32px', textDecoration: 'none', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', fontSize: '14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }} onClick={() => setMenyApen(false)}>
                {item.navn}
              </Link>
            ))}
          </div>
          {hoyremeny.map((el) => (
            <Link key={el.navn} href={el.lenke} style={{ background: 'rgba(255,255,255,0.08)', color: '#e0e0e0', padding: '12px 20px', borderRadius: '10px', fontWeight: 500, border: '1px solid rgba(255,255,255,0.15)', textDecoration: 'none', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }} onClick={() => setMenyApen(false)}>
              {el.navn}
            </Link>
          ))}
          <a href="https://www.instagram.com/smebygym?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(255,255,255,0.08)', color: '#e0e0e0', padding: '12px 20px', borderRadius: '10px', fontWeight: 500, border: '1px solid rgba(255,255,255,0.15)', textDecoration: 'none', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setMenyApen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            Instagram
          </a>
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-meny { display: none !important; }
          .mobil-header { display: flex !important; }
          .mobil-dropdown { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
