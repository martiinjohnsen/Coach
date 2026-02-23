'use client';

import { useEffect, useRef } from 'react';
import Navigasjonsbar from './komponenter/Navigasjonsbar';
import Bunntekst from './komponenter/Bunntekst';

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(32px)';
    el.style.transition = `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`;
    let seen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        } else if (seen && entry.boundingClientRect.top > 0) {
          seen = false;
          el.style.opacity = '0';
          el.style.transform = 'translateY(32px)';
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} style={{ opacity: 0, height: '100%' }}>{children}</div>;
}

const nyheter = [
  {
    tittel: 'Hvorfor styrketrening er viktigere enn du tror',
    beskrivelse: 'Styrketrening handler ikke bare om muskler – det styrker skjelettet, forbedrer hormonnivåer og øker forbrenningen din hele døgnet. Les mer om hvorfor alle bør trene styrke.',
    bilde: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
    dato: '15. jan 2025',
    kategori: 'Trening',
  },
  {
    tittel: 'Protein: Hvor mye trenger du egentlig?',
    beskrivelse: 'Mange spiser enten for lite eller for mye protein. Her er en enkel guide til hvor mye du faktisk trenger basert på treningsvolum og mål.',
    bilde: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&h=400&fit=crop',
    dato: '8. jan 2025',
    kategori: 'Kosthold',
  },
  {
    tittel: 'Push/Pull/Legs – Det ultimate programmet?',
    beskrivelse: 'Push/Pull/Legs er et av de mest populære treningssplittene i verden. Vi ser på hvorfor det fungerer, og hvordan du kan tilpasse det til ditt nivå.',
    bilde: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop',
    dato: '2. jan 2025',
    kategori: 'Trening',
  },
  {
    tittel: 'Søvn og restitusjon – Den glemte treningsfaktoren',
    beskrivelse: 'Du kan trene perfekt og spise riktig, men uten god søvn vil resultatene utebli. Her er tipsene som gjør en forskjell.',
    bilde: 'https://images.unsplash.com/photo-1520206183501-b80df61043c2?w=600&h=400&fit=crop',
    dato: '20. des 2024',
    kategori: 'Helse',
  },
  {
    tittel: 'Kreatin: Myter vs. fakta',
    beskrivelse: 'Er kreatin trygt? Gjør det deg oppblåst? Vi tar for oss de vanligste mytene og ser på hva forskningen faktisk sier.',
    bilde: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=600&h=400&fit=crop',
    dato: '12. des 2024',
    kategori: 'Kosttilskudd',
  },
  {
    tittel: 'Slik setter du realistiske treningsmål',
    beskrivelse: 'De fleste gir opp fordi målene er for vage eller uoppnåelige. Lær hvordan du setter SMART-mål som faktisk motiverer deg.',
    bilde: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
    dato: '5. des 2024',
    kategori: 'Motivasjon',
  },
];

export default function Hjem() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #ffffff 0%, #e0e0e0 20%, #4a4a4a 60%, #0a0a0a 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Subtil lyseffekt i bakgrunnen */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '15%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <Navigasjonsbar />
      
      {/* Hero seksjon */}
      <section
        style={{
          paddingTop: '140px',
          paddingBottom: '60px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <h1
          style={{
            fontSize: '72px',
            fontWeight: 700,
            color: '#1a1a1a',
            fontFamily: 'var(--font-oswald), Impact, sans-serif',
            letterSpacing: '4px',
            marginBottom: '4px',
            fontStyle: 'italic',
          }}
        >
          SMEBY GYM
        </h1>
        <p
          style={{
            fontSize: '20px',
            color: '#4a4a4a',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontWeight: 300,
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: '1.6',
          }}
        >
          Personlig trening og coaching tilpasset dine mål
        </p>
      </section>

      {/* Nyheter seksjon */}
      <main
        style={{
          flex: 1,
          position: 'relative',
          zIndex: 1,
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 24px 60px 24px',
          width: '100%',
        }}
      >
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 600,
            color: '#ffffff',
            fontFamily: 'var(--font-oswald), Impact, sans-serif',
            marginBottom: '32px',
            letterSpacing: '2px',
            fontStyle: 'italic',
          }}
        >
          SISTE NYTT
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px',
            alignItems: 'stretch',
          }}
        >
          {nyheter.map((nyhet, index) => (
            <FadeIn key={index} delay={index * 0.08}>
            <article
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(30,30,30,0.78) 0%, rgba(15,15,15,0.68) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.28)',
                borderTop: '1px solid rgba(255,255,255,0.45)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 4px 24px rgba(0,0,0,0.25)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 32px rgba(0,0,0,0.25), 0 0 16px rgba(255,255,255,0.08)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.2), 0 4px 24px rgba(0,0,0,0.18)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Bilde */}
              <div
                style={{
                  width: '100%',
                  height: '200px',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={nyhet.bilde}
                  alt={nyhet.tittel}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease, transform-origin 0s',
                    transformOrigin: '50% 50%',
                    filter: 'brightness(0.88) saturate(0.9)',
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.transformOrigin = `${x}% ${y}%`;
                    e.currentTarget.style.transform = 'scale(1.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.transformOrigin = '50% 50%';
                  }}
                />
                {/* Mørk gradient-overlay nederst */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '60px',
                  background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 100%)',
                  pointerEvents: 'none',
                }} />
              </div>

              {/* Innhold */}
              <div style={{ padding: '20px', flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#ccc',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                      padding: '4px 10px',
                      background: 'rgba(255,255,255,0.12)',
                      borderRadius: '20px',
                    }}
                  >
                    {nyhet.kategori}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      color: '#999',
                      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                    }}
                  >
                    {nyhet.dato}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '19px',
                    fontWeight: 600,
                    color: '#ffffff',
                    fontFamily: 'var(--font-oswald), Impact, sans-serif',
                    marginBottom: '8px',
                    lineHeight: '1.25',
                    letterSpacing: '0.5px',
                  }}
                >
                  {nyhet.tittel}
                </h3>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#d8d8d8',
                    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                    lineHeight: '1.6',
                  }}
                >
                  {nyhet.beskrivelse}
                </p>
              </div>
            </article>
            </FadeIn>
          ))}
        </div>
      </main>

      {/* FAQ seksjon */}
      <section
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '760px',
          margin: '0 auto',
          padding: '0 24px 80px 24px',
          width: '100%',
        }}
      >
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 600,
            color: '#ffffff',
            fontFamily: 'var(--font-oswald), Impact, sans-serif',
            marginBottom: '28px',
            letterSpacing: '2px',
            fontStyle: 'italic',
          }}
        >
          OFTE STILTE SPØRSMÅL
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            { sporsmal: 'Hvor ofte bør jeg trene i uka for best resultat?', svar: 'For de fleste er 3–4 økter i uka et godt utgangspunkt. Det viktigste er konsistens over tid – tre ganger hver uke i ett år slår seks ganger i to måneder og så ingenting. Gi kroppen tid til å restituere seg mellom øktene.' },
            { sporsmal: 'Må jeg følge et veldig strengt kosthold for å se resultater?', svar: 'Nei. Et bærekraftig kosthold du faktisk holder over tid er alltid bedre enn en streng diett du gir opp etter fire uker. Fokuser på nok protein (ca. 1,6–2g per kg kroppsvekt), spis mye grønnsaker og vær i kalorikontroll.' },
            { sporsmal: 'Hva er egentlig forskjellen på Push, Pull og Legs?', svar: 'Push-dagen trener alt du «dytter»: bryst, skuldre og triceps. Pull-dagen trener alt du «trekker»: rygg og biceps. Legs er bein – quadriceps, hamstrings og legger. Denne splitten fungerer fordi muskelgruppene får nok hvile mellom øktene.' },
            { sporsmal: 'Taper jeg muskler hvis jeg tar noen dager fri?', svar: 'Ikke i det hele tatt. Muskler bruker lang tid på å bygges og forsvinner ikke på et par dager. Faktisk er hvile en viktig del av prosessen – det er når du hviler at musklene vokser.' },
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
            <div style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.38) 100%)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', borderTop: '1px solid rgba(255,255,255,0.2)', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)' }}>
              <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <p style={{ fontSize: '15px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600, margin: 0, lineHeight: '1.5' }}>{item.sporsmal}</p>
              </div>
              <div style={{ padding: '14px 20px 16px 20px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 100%)', border: '1px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', fontStyle: 'italic', flexShrink: 0 }}>SG</div>
                <div style={{ flex: 1 }}>
                  <div style={{ marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#aaa', fontFamily: 'Inter, system-ui, sans-serif' }}>Stian · Smeby Gym</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#bbb', fontFamily: 'Inter, system-ui, sans-serif', margin: 0, lineHeight: '1.65' }}>{item.svar}</p>
                </div>
              </div>
            </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <Bunntekst />
    </div>
  );
}
