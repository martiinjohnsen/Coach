'use client';

import Navigasjonsbar from '../komponenter/Navigasjonsbar';
import Bunntekst from '../komponenter/Bunntekst';
import FadeIn from '../komponenter/FadeIn';

export default function OmMeg() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f4f4f4 0%, #d8d8d8 25%, #3a3a3a 65%, #0a0a0a 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navigasjonsbar />
      <main style={{ paddingTop: '96px', flex: 1, paddingBottom: '60px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

          <FadeIn delay={0}>
            <h1 style={{ fontSize: '60px', fontWeight: 700, color: '#ffffff', marginBottom: '40px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic' }}>
              OM MEG
            </h1>
          </FadeIn>

          {/* Bilde + intro */}
          <FadeIn delay={0.1}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '40px', alignItems: 'flex-start', marginBottom: '48px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', aspectRatio: '3/4' }}>
                <img
                  src="/DA8CA635-AF17-4577-B52C-EC701904704E.png"
                  alt="Stian Smeby Øyen - Personal Trainer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              <div>
                <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#ffffff', marginBottom: '6px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '1px', fontStyle: 'italic' }}>
                  STIAN SMEBY ØYEN
                </h2>
                <p style={{ fontSize: '13px', color: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif', marginBottom: '20px', letterSpacing: '1.5px', textTransform: 'uppercase', opacity: 0.65 }}>
                  Sertifisert Personal Trainer · Smeby Gym
                </p>
                <p style={{ fontSize: '15px', color: '#e8e8e8', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.75', marginBottom: '16px' }}>
                  Jeg heter Stian Smeby Øyen og er sertifisert Personal Trainer med base på Smeby Gym.
                  Jeg har alltid vært lidenskapelig opptatt av trening, helse og det å hjelpe andre
                  med å nå målene sine – enten det dreier seg om å bygge muskler, gå ned i vekt
                  eller bare bli sterkere i hverdagen.
                </p>
                <p style={{ fontSize: '15px', color: '#e8e8e8', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.75' }}>
                  Jeg tror på en helhetlig tilnærming: riktig trening, god ernæring og nok hvile.
                  Ingen quick-fixes – bare solid, bærekraftig fremgang som varer.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Info-kort */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '48px' }}>
            {[
              { ikon: '🏋️', tittel: 'Begynte å trene', tekst: 'Jeg fikk opp øynene for styrketrening da jeg var 16 år. Det startet som et hobbyprosjekt hjemme, men ble raskt en livsstil.' },
              { ikon: '🎓', tittel: 'Utdanning', tekst: 'PT-sertifisert gjennom AFPT med videreutdanning innen ernæring, rehabilitering og periodisering.' },
              { ikon: '💡', tittel: 'Hvorfor trening?', tekst: 'Trening påvirker mental helse, selvtillit og livskvalitet. Det er den beste investeringen du kan gjøre i deg selv.' },
              { ikon: '🎯', tittel: 'Min filosofi', tekst: 'Alle er forskjellige. Jeg skreddersyr programmer etter dine mål, din hverdag og ditt nivå.' },
            ].map((kort, i) => (
              <FadeIn key={i} delay={0.3 + i * 0.12} style={{ height: '100%' }}>
                <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', borderTop: '1px solid rgba(255,255,255,0.22)', borderRadius: '14px', padding: '22px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)', height: '100%', boxSizing: 'border-box' }}>
                  <div style={{ fontSize: '26px', marginBottom: '10px' }}>{kort.ikon}</div>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', marginBottom: '8px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '1px', fontStyle: 'italic' }}>
                    {kort.tittel.toUpperCase()}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#d0d0d0', fontFamily: 'Inter, system-ui, sans-serif', lineHeight: '1.65' }}>
                    {kort.tekst}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </main>
      <Bunntekst />
    </div>
  );
}