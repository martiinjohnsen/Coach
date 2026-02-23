import Navigasjonsbar from '../komponenter/Navigasjonsbar';
import '../stilfiler/globals.css';

export default function Tilbakemeldinger() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-black">
      <Navigasjonsbar />
      
      <main className="pt-20 h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Tilbakemeldinger</h1>
          <p className="text-2xl text-gray-600">Her kommer det mer</p>
        </div>
      </main>
    </div>
  );
}
