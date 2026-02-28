import React from 'react';

const GenerateConspiracyButton = ({
  isGenerating,
  readyGuestCount,
  onClick,
}) => {
  const requiredGuests = 3;
  const isReady = readyGuestCount >= requiredGuests;
  const isDisabled = isGenerating || !isReady;

  return (
    <div className="py-12 text-center">
      <button
        disabled={isDisabled}
        onClick={onClick}
        className={`w-full max-w-lg mx-auto py-4 px-6 text-black font-bold tracking-widest uppercase transition-all duration-300
          ${
            isGenerating
              ? 'bg-[var(--nn-muted)] animate-pulse'
              : 'bg-[var(--nn-pink)] hover:brightness-125 hover:shadow-[var(--nn-glow-pink)]'
          }
          ${isDisabled && !isGenerating ? 'opacity-40 cursor-not-allowed' : ''}
        `}
      >
        {isGenerating ? 'Compiling Dossiers...' : 'Initiate Conspiracy'}
      </button>

      {isGenerating && (
        <div className="mt-6">
          <p className="text-[var(--nn-pink)] tracking-widest">
            COMPILING DOSSIERS...
          </p>
          <p className="text-[var(--nn-muted)] text-xs tracking-wide mt-2">
            DEEP ANALYSIS IN PROGRESS — COMPLEX CONSPIRACIES TAKE 15-30 SECONDS
          </p>
        </div>
      )}

      {!isGenerating && !isReady && (
        <p className="text-[var(--nn-muted)] mt-4">
          {`At least ${requiredGuests} operatives must have an alias and quirk before initiating.`}
        </p>
      )}
    </div>
  );
};

export default GenerateConspiracyButton;
