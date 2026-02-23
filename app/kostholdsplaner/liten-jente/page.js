'use client';

import Navigasjonsbar from '../../komponenter/Navigasjonsbar';
import Bunntekst from '../../komponenter/Bunntekst';

const data = {
  tittel: 'LITEN JENTE',
  aldersgruppe: '7–10 år',
  kjonn: 'Jente',
  protein: 19,
  fett: 35,
  karbo: 43,
  fiber: 4,
  beskrivelse: 'Kostholdsplanen for jenter i alderen 7–10 år er tilpasset vekst og utvikling. Karbohydrater gir energi til lek og læring, mens protein støtter muskel- og beinvekst.',
  mal: [
    'Støtte normal vekst og utvikling',
    'Gi jevn energi gjennom skoledagen',
    'Bygge sunne matvaner tidlig',
    'Sikre nok kalsium og jern',
  ],
  eksempler: [
    { maltid: 'Frokost', mat: 'Havregrøt med bær og melk' },
    { maltid: 'Lunsj', mat: 'Grovt brød med kylling og grønnsaker' },
    { maltid: 'Middag', mat: 'Laks med ris og brokkoli' },
    { maltid: 'Mellommåltid', mat: 'Frukt og yoghurt' },
  ],
};

function PieChart({ protein, fett, karbo, fiber }) {
  const total = protein + fett + karbo + fiber;
  const segments = [
    { label: 'Protein', value: protein, color: '#4a9a8a' },
    { label: 'Fett', value: fett, color: '#e8a855' },
    { label: 'Karbohydrater', value: karbo, color: '#5b8dd9' },
    { label: 'Kostfiber', value: fiber, color: '#2d6e5e' },
  ];

  const cx = 140, cy = 140, r = 118, inner = 50;

  function getSlice(startPct, endPct) {
    const s = (startPct / 100) * 2 * Math.PI - Math.PI / 2;
    const e = (endPct / 100) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s);
    const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e);
    const large = endPct - startPct > 50 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  }

  function getMidAngle(startPct, endPct) {
    return ((startPct + endPct) / 2 / 100) * 2 * Math.PI - Math.PI / 2;
  }

  let cumulative = 0;
  const slices = segments.map(seg => {
    const start = cumulative;
    cumulative += (seg.value / total) * 100;
    return { ...seg, start, end: cumulative };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <svg width="280" height="280" viewBox="0 0 280 280" style={{ overflow: 'visible' }}>
        {slices.map((seg, i) => (
          <path key={i} d={getSlice(seg.start, seg.end)} fill={seg.color} stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
        ))}
        <circle cx={cx} cy={cy} r={inner} fill="rgba(0,0,0,0.55)" />
        {slices.map((seg, i) => {
          const mid = getMidAngle(seg.start, seg.end);
          if (seg.value >= 6) {
            const lr = (r + inner) / 2 + 10;
            return (
              <text key={i} x={cx + lr * Math.cos(mid)} y={cy + lr * Math.sin(mid) + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="var(--font-oswald), sans-serif">{seg.value}%</text>
            );
          } else {
            const labelR = r + 22;
            const lx = cx + labelR * Math.cos(mid), ly = cy + labelR * Math.sin(mid);
            return (
              <text key={i} x={lx} y={ly + 4} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" fontFamily="var(--font-oswald), sans-serif">{seg.value}%</text>
            );
          }
        })}
        <text x={cx} y={cy + 6} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" fontFamily="var(--font-oswald), sans-serif" fontStyle="italic">%</text>
      </svg>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%', maxWidth: '320px' }}>
        {segments.map((seg, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '13px', height: '13px', borderRadius: '3px', background: seg.color, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.85 }}>{seg.label}</div>
              <div style={{ fontSize: '17px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif' }}>{seg.value}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KostholdsplanerLitenJente() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #ffffff 0%, #e0e0e0 20%, #4a4a4a 60%, #0a0a0a 100%)', display: 'flex', flexDirection: 'column' }}>
      <Navigasjonsbar />
      <main style={{ paddingTop: '100px', flex: 1, paddingBottom: '80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

          {/* Overskrift */}
          <div style={{ marginBottom: '48px' }}>
            <p style={{ fontSize: '13px', color: '#888', fontFamily: 'Inter, system-ui, sans-serif', marginBottom: '6px', letterSpacing: '2px', textTransform: 'uppercase' }}>Kostholdsplaner</p>
            <h1 style={{ fontSize: '56px', fontWeight: 700, color: '#ffffff', margin: 0, fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic', lineHeight: 1 }}>
              {data.tittel}
            </h1>
            <p style={{ fontSize: '18px', color: '#bbb', fontFamily: 'Inter, system-ui, sans-serif', marginTop: '8px' }}>{data.aldersgruppe}</p>
          </div>

          {/* Hoveddel — to kolonner */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>

            {/* Venstre: Kakediagram */}
            <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '18px', padding: '32px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,0,0,0.3)' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', letterSpacing: '1px', marginBottom: '24px', fontStyle: 'italic' }}>MAKRONÆRING</h2>
              <PieChart protein={data.protein} fett={data.fett} karbo={data.karbo} fiber={data.fiber} />
            </div>

            {/* Høyre: Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Menyprofil */}
              <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '18px', padding: '24px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,0,0,0.3)' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', letterSpacing: '1px', marginBottom: '16px', fontStyle: 'italic' }}>MENYPROFIL</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Kjønn</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>{data.kjonn}</span>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Aldersgruppe</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>{data.aldersgruppe}</span>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Protein</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', background: '#4a9a8a', padding: '2px 10px', borderRadius: '20px' }}>{data.protein}%</span>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Fett</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', background: '#e8a855', padding: '2px 10px', borderRadius: '20px' }}>{data.fett}%</span>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Karbohydrater</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', background: '#5b8dd9', padding: '2px 10px', borderRadius: '20px' }}>{data.karbo}%</span>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', opacity: 0.75 }}>Kostfiber</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', background: '#2d6e5e', padding: '2px 10px', borderRadius: '20px' }}>{data.fiber}%</span>
                  </div>
                </div>
              </div>

              {/* Beskrivelse */}
              <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '18px', padding: '24px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,0,0,0.3)' }}>
                <p style={{ fontSize: '14px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.7', margin: 0 }}>{data.beskrivelse}</p>
              </div>
            </div>
          </div>

          {/* Mål */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '18px', padding: '28px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,0,0,0.3)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', letterSpacing: '1px', marginBottom: '16px', fontStyle: 'italic' }}>MÅL</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {data.mal.map((m, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ color: '#2ecc71', fontSize: '16px', lineHeight: '1.4', fontWeight: 900 }}>✓</span>
                    <span style={{ fontSize: '14px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.5' }}>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Eksempeldag */}
            <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 100%)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '18px', padding: '28px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,0,0,0.3)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', letterSpacing: '1px', marginBottom: '16px', fontStyle: 'italic' }}>EKSEMPELDAG</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {data.eksempler.map((e, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', background: 'rgba(255,255,255,0.15)', padding: '4px 8px', borderRadius: '6px', textAlign: 'center', display: 'block' }}>{e.maltid}</span>
                    <span style={{ fontSize: '13px', color: '#f0f0f0', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.4' }}>{e.mat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
      <Bunntekst />
    </div>
  );
}
