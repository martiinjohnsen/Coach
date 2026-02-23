'use client';

import Navigasjonsbar from '../komponenter/Navigasjonsbar';
import Bunntekst from '../komponenter/Bunntekst';
import FadeIn from '../komponenter/FadeIn';

const tilbakemeldinger = [
  {
    navn: 'Emilie R.',
    avatar: 'E',
    tid: '1 uke siden',
    tekst: 'Har trent med Stian i tre måneder og resultatene er helt utrolige. Ikke bare fysisk – jeg har aldri følt meg stærkere eller mer motivert. Han forklarer alt på en enkel og forståelig måte.',
    stjerner: 5,
  },
  {
    navn: 'Fredrik L.',
    avatar: 'F',
    tid: '3 uker siden',
    tekst: 'Stian er seriøs når det gjelder. Han møter deg der du er og pusher deg til å bli bedre. Programmet han lagde til meg passet perfekt inn i hverdagen min.',
    stjerner: 4,
  },
  {
    navn: 'Ingrid M.',
    avatar: 'I',
    tid: '1 måned siden',
    tekst: 'Alltid vært litt skeptisk til PT, men Stian gjorde meg trygg fra dag én. Han er profesjonell, hyggelig og virkelig engasjert i fremgangen din. Anbefales på det varmeste!',
    stjerner: 5,
  },
  {
    navn: 'Ole K.',
    avatar: 'O',
    tid: '6 uker siden',
    tekst: 'Gått ned 8 kg på to måneder og føler meg bedre enn på lenge. Kosten- og treningsplan fra Stian har vært gull verdt. Rå oppfølging!',
    stjerner: 4,
  },
  {
    navn: 'Sara N.',
    avatar: 'S',
    tid: '2 måneder siden',
    tekst: 'Har ikke hatt mer energi i hverdagen enn nå. Stian lærte meg at det handler om livsstil, ikke perfeksjon. Den innstillingen har endret alt for meg.',
    stjerner: 5,
  },
];

export default function Tilbakemeldinger() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8e8e8 0%, #c4c4c4 30%, #3a3a3a 70%, #0a0a0a 100%)', display: 'flex', flexDirection: 'column' }}>
      <Navigasjonsbar />
      <main style={{ paddingTop: '96px', flex: 1, paddingBottom: '60px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px' }}>

          <FadeIn delay={0}>
            <h1 style={{ fontSize: '60px', fontWeight: 700, color: '#ffffff', marginBottom: '8px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic' }}>TILBAKEMELDINGER</h1>
            <p style={{ fontSize: '15px', color: '#888', fontFamily: 'Inter, system-ui, sans-serif', marginBottom: '40px' }}>Hva klientene sier</p>
          </FadeIn>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {tilbakemeldinger.map((t, i) => (
              <FadeIn key={i} delay={i * 0.08}>
              <div style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.38) 100%)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', borderTop: '1px solid rgba(255,255,255,0.2)', borderRadius: '14px', padding: '20px', display: 'flex', gap: '14px', alignItems: 'flex-start', boxShadow: '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', flexShrink: 0 }}>
                  {t.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: '#e0e0e0', fontFamily: 'Inter, system-ui, sans-serif' }}>{t.navn}</span>
                      <span style={{ fontSize: '11px', color: '#555', fontFamily: 'Inter, system-ui, sans-serif' }}>{t.tid}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[1,2,3,4,5].map((s) => (
                        <span key={s} style={{ color: s <= t.stjerner ? '#f5c518' : 'rgba(255,255,255,0.15)', fontSize: '15px' }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: '14px', color: '#bbb', fontFamily: 'Inter, system-ui, sans-serif', margin: 0, lineHeight: '1.65' }}>{t.tekst}</p>
                </div>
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
