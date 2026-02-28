import React from 'react';
import OperativeCard from './OperativeCard';

const OperativeRoster = ({
  guests, setGuestCount, onGuestChange, onRandomize, onGeneratePortrait,
  mysteryKit, onUplinkAll, isUplinkingAll, uplinkProgress, anyPortraitLoading, allPortraitsDone
}) => {
  const guestCount = guests.length;
  
  return (
    <div className="mb-12">
      {!mysteryKit ? (
        <div className="mb-8">
          <label htmlFor="operative-count" className="block text-sm uppercase tracking-[0.3em] text-[var(--nn-pink)] mb-3">
            // Number of Operatives
          </label>
          <input
            id="operative-count"
            type="number" min="3" max="10"
            value={guestCount}
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className="w-48 bg-[var(--nn-bg)] border border-[var(--nn-border)] rounded-none p-2 text-center text-[var(--nn-text)] font-mono focus:outline-none focus:border-[var(--nn-pink)] focus:shadow-[var(--nn-glow-input)] transition-all duration-300"
          />
          <p className="text-xs text-[var(--nn-muted)] mt-2">Min 3 required for a functional conspiracy</p>
        </div>
      ) : (
        <div className="my-12 text-center">
            <button 
                onClick={onUplinkAll}
                disabled={isUplinkingAll || allPortraitsDone || anyPortraitLoading}
                className={`py-3 px-8 bg-transparent border border-[var(--nn-cyan)] text-[var(--nn-cyan)] hover:shadow-[var(--nn-glow-cyan)] font-mono uppercase tracking-widest transition-all duration-300
                ${(isUplinkingAll || allPortraitsDone || anyPortraitLoading) ? 'opacity-40 cursor-not-allowed' : ''}`}>
                {allPortraitsDone ? 'All Operatives Confirmed' : 'Uplink All Operatives'}
            </button>
            {isUplinkingAll && (
                <p className="text-[var(--nn-cyan)] text-sm mt-3 font-mono">
                    UPLINK PROGRESS: {uplinkProgress} / {guestCount}
                </p>
            )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guests.map((guest, index) => (
          <OperativeCard
            key={guest.id}
            guest={guest}
            index={index}
            onGuestChange={onGuestChange}
            onRandomize={onRandomize}
            onGeneratePortrait={onGeneratePortrait}
            portraitsUnlocked={!!mysteryKit}
          />
        ))}
      </div>
    </div>
  );
};

export default OperativeRoster;