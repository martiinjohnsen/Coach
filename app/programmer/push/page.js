'use client';

import Navigasjonsbar from '../../komponenter/Navigasjonsbar';
import Bunntekst from '../../komponenter/Bunntekst';

export default function Push() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #e8e8e8 0%, #c4c4c4 30%, #3a3a3a 70%, #0a0a0a 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navigasjonsbar />
      <main
        style={{
          paddingTop: '96px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          flex: 1,
          flexDirection: 'column',
          paddingBottom: '60px',
          textAlign: 'center',
        }}
      >
        <div style={{ width: '100%' }}>
          <h1
            style={{
              fontSize: '60px',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '8px',
              fontFamily: 'var(--font-oswald), Impact, sans-serif',
              letterSpacing: '3px',
              fontStyle: 'italic',
            }}
          >
            PUSH
          </h1>
          <p
            style={{
              fontSize: '18px',
              color: '#aaa',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontWeight: 300,
            }}
          >
            Bryst, skuldre og triceps
          </p>
        </div>
      </main>
      <Bunntekst />
    </div>
  );
}
