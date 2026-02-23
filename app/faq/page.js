'use client';

import Navigasjonsbar from '../komponenter/Navigasjonsbar';
import Bunntekst from '../komponenter/Bunntekst';

const sporsmal = [
  {
    sporsmal: 'Hvor ofte bør jeg trene i uka for best resultat?',
    svar: 'For de fleste er 3–4 økter i uka et godt utgangspunkt. Det viktigste er konsistens over tid – tre ganger hver uke i ett år slår seks ganger i to måneder og så ingenting. Gi kroppen tid til å restituere seg mellom øktene.',
  },
  {
    sporsmal: 'Må jeg følge et veldig strengt kosthold for å se resultater?',
    svar: 'Nei. Et bærekraftig kosthold du faktisk holder over tid er alltid bedre enn en streng diett du gir opp etter fire uker. Fokuser på nok protein (ca. 1,6–2g per kg kroppsvekt), spis mye grønnsaker og vær i kalorikontroll. Så enkelt – og så vanskelig.',
  },
  {
    sporsmal: 'Hva er egentlig forskjellen på Push, Pull og Legs?',
    svar: 'Push-dagen trener alt du «dytter»: bryst, skuldre og triceps. Pull-dagen trener alt du «trekker»: rygg og biceps. Legs er bein – quadriceps, hamstrings og legger. Denne splitten er veldig effektiv fordi muskelgruppene får nok hvile mellom øktene.',
  },
  {
    sporsmal: 'Taper jeg muskler hvis jeg tar noen dager fri?',
    svar: 'Ikke i det hele tatt. Muskler bruker lang tid på å bygges, og de forsvinner ikke på et par dager. Faktisk er hvile en viktig del av prosessen – det er når du hviler at musklene vøkser. Så ta de dagene av med god samvittighet.',
  },
  {
    sporsmal: 'Trenger jeg treningspartner eller coach for å få resultater?',
    svar: 'Du kan absolutt trene alene og oppnå gode resultater. Men en coach hjelper deg å unngå vanlige feil, holder deg ansvarlig og skreddersyr programmet ditt. For mange er det den faktoren som gjør at de faktisk holder på over tid.',
  },
  {
    sporsmal: 'Hva bør jeg spise etter trening?',
    svar: 'Et måltid med godt protein og karbohydrater innen 1–2 timer etter trening er ideelt. Eksempler: kylling med ris, quark med frukt, eller en proteinshake med banan. Det viktigste er at du faktisk spiser nok gjennom hele dagen – ikke bare ett måltid.',
  },
];

export default function FAQ() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8e8e8 0%, #c4c4c4 30%, #3a3a3a 70%, #0a0a0a 100%)', display: 'flex', flexDirection: 'column' }}>
      <Navigasjonsbar />
      <main style={{ paddingTop: '96px', flex: 1, paddingBottom: '60px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px' }}>

          <h1 style={{ fontSize: '60px', fontWeight: 700, color: '#ffffff', marginBottom: '8px', fontFamily: 'var(--font-oswald), Impact, sans-serif', letterSpacing: '3px', fontStyle: 'italic' }}>FAQ</h1>
          <p style={{ fontSize: '15px', color: '#888', fontFamily: 'Inter, system-ui, sans-serif', marginBottom: '40px' }}>Ofte stilte spørsmål</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {sporsmal.map((item, i) => (
              <div key={i} style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.38) 100%)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.12)', borderTop: '1px solid rgba(255,255,255,0.2)', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)' }}>

                {/* Spørsmål */}
                <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  <p style={{ fontSize: '15px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600, margin: 0, lineHeight: '1.5' }}>{item.sporsmal}</p>
                </div>

                {/* Svar */}
                <div style={{ padding: '16px 20px 18px 20px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 100%)', border: '1px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-oswald), sans-serif', fontStyle: 'italic', flexShrink: 0 }}>
                    SG
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#e0e0e0', fontFamily: 'Inter, system-ui, sans-serif' }}>Stian · Smeby Gym</span>
                      <span style={{ fontSize: '11px', color: '#555', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: '10px', fontFamily: 'Inter, system-ui, sans-serif' }}>Trener</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#bbb', fontFamily: 'Inter, system-ui, sans-serif', margin: 0, lineHeight: '1.65' }}>{item.svar}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </main>
      <Bunntekst />
    </div>
  );
}
