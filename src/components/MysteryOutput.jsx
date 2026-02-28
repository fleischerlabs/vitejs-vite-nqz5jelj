import React from 'react';
import HostGuide from './HostGuide';
import DossierPreviews from './DossierPreviews';

const MysteryOutput = ({ kit, onPrint }) => {
  if (!kit) return null;
  return (
    <div className="space-y-16 py-8 animate-fadeIn">
      {/* ... fadeIn animation style ... */}
      <div className="text-center">
        <h2 className="text-3xl uppercase tracking-[0.3em] text-[var(--nn-pink)]">
          // Classified Intelligence
        </h2>
        <p className="text-lg text-[var(--nn-cyan)] mt-2 font-mono">
          Theme: {kit.theme}
        </p>
      </div>
      <HostGuide
        guide={kit.host_guide}
        rounds={kit.rounds}
        killer={kit.killer}
        victim={kit.victim}
      />
      <DossierPreviews dossiers={kit.dossiers} />
      <div className="text-center pt-8">
        <button
          onClick={onPrint}
          className="py-4 px-12 bg-[var(--nn-pink)] hover:brightness-125 hover:shadow-[var(--nn-glow-pink)] text-black font-bold tracking-widest uppercase transition-all duration-300"
        >
          Print / Export Kit
        </button>
        <p className="text-xs text-[var(--nn-muted)] mt-2 font-mono">
          // Portraits are optional for printing
        </p>
      </div>
    </div>
  );
};
export default MysteryOutput;