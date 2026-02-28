import React from 'react';

const PortraitBox = ({ guest, onRetry }) => {
  if (guest.portraitLoading) {
    return (
      <div className="w-[200px] h-[200px] mx-auto bg-[var(--nn-bg)] border border-[var(--nn-cyan)] flex flex-col items-center justify-center p-4 animate-uplink-pulse">
         <style>{`
            @keyframes uplink-pulse {
              0%   { box-shadow: 0 0 5px var(--nn-cyan); }
              50%  { box-shadow: 0 0 20px var(--nn-cyan), inset 0 0 15px var(--nn-cyan); }
              100% { box-shadow: 0 0 5px var(--nn-cyan); }
            }
            .animate-uplink-pulse { animation: uplink-pulse 2s ease-in-out infinite; }
        `}</style>
        <p className="text-[var(--nn-cyan)] tracking-widest text-xs uppercase text-center animate-pulse">Uplink In Progress...</p>
      </div>
    );
  }

  if (guest.portraitBase64) {
    return (
      <div className="w-[200px] h-[200px] mx-auto border border-[var(--nn-cyan)] shadow-[var(--nn-glow-cyan)] flex flex-col items-center justify-center">
        <img src={`data:${guest.portraitMimeType};base64,${guest.portraitBase64}`} alt={`Portrait of ${guest.name}`} className="w-full h-full object-cover"/>
      </div>
    );
  }
  
  if (guest.portraitError) {
    let message = 'SIGNAL LOST';
    let subMessage = null;
    if (guest.portraitError === 'UPLINK_BLOCKED') message = 'UPLINK BLOCKED';
    if (guest.portraitError === 'UPLINK_BLOCKED') subMessage = 'SIGNAL FILTERED';
    if (guest.portraitError === 'RATE_LIMIT') message = 'RATE LIMIT HIT';
    if (guest.portraitError === 'RATE_LIMIT') subMessage = 'RETRYING IN 10S...';
    
    return (
       <div className="w-[200px] h-[200px] mx-auto bg-[var(--nn-bg)] border border-[var(--nn-pink)] flex flex-col items-center justify-center p-4 text-center">
          <p className="text-[var(--nn-pink)] tracking-widest text-sm uppercase">{message}</p>
          {subMessage && <p className="text-[var(--nn-muted)] text-xs mt-1">{subMessage}</p>}
          {guest.portraitError !== 'RATE_LIMIT' && (
            <button onClick={onRetry} className="mt-4 py-1 px-3 bg-transparent border border-[var(--nn-cyan)] text-[var(--nn-cyan)] hover:shadow-[var(--nn-glow-cyan)] font-mono uppercase tracking-widest text-xs">
              Retry
            </button>
          )}
       </div>
    );
  }

  // Default / Unlocked State
  return (
    <div className="w-[200px] h-[200px] mx-auto bg-[var(--nn-bg)] border border-[var(--nn-border)] flex flex-col items-center justify-center p-4">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[var(--nn-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <p className="text-[var(--nn-cyan)] tracking-widest text-xs uppercase mt-3 text-center">Ready for Uplink</p>
    </div>
  );
};

const OperativeCard = ({ guest, index, onGuestChange, onRandomize, onGeneratePortrait, portraitsUnlocked }) => {
  const handleInputChange = (e) => onGuestChange(index, e.target.name, e.target.value);
  const handleRandomizeClick = () => onRandomize(index);
  const handleGeneratePortraitClick = () => onGeneratePortrait(index);

  return (
    <div className="bg-[var(--nn-card)] border border-[var(--nn-border)] p-6 flex flex-col gap-6">
      <h3 className="text-lg uppercase tracking-[0.2em] text-[var(--nn-cyan)]">Operative {index + 1}</h3>
      
      <div className="flex flex-col gap-4">
        <input type="text" name="name" placeholder="Alias / Character Name" value={guest.name} onChange={handleInputChange} disabled={!!portraitsUnlocked} className={`w-full bg-[var(--nn-bg)] border border-[var(--nn-border)] rounded-none p-2 text-[var(--nn-text)] font-mono focus:outline-none focus:border-[var(--nn-pink)] focus:shadow-[var(--nn-glow-input)] transition-all duration-300 ${!!portraitsUnlocked ? 'opacity-60' : ''}`} />
        <input type="text" name="quirk" placeholder="Personality Quirk or Background" value={guest.quirk} onChange={handleInputChange} disabled={!!portraitsUnlocked} className={`w-full bg-[var(--nn-bg)] border border-[var(--nn-border)] rounded-none p-2 text-[var(--nn-text)] font-mono focus:outline-none focus:border-[var(--nn-pink)] focus:shadow-[var(--nn-glow-input)] transition-all duration-300 ${!!portraitsUnlocked ? 'opacity-60' : ''}`} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={handleRandomizeClick} disabled={!!portraitsUnlocked} className={`py-2 bg-transparent border border-[var(--nn-cyan)] text-[var(--nn-cyan)] hover:shadow-[var(--nn-glow-cyan)] font-mono uppercase tracking-widest text-sm transition-shadow duration-300 ${!!portraitsUnlocked ? 'opacity-40 cursor-not-allowed' : ''}`}>Randomize</button>
        
        {portraitsUnlocked ? (
            <button onClick={handleGeneratePortraitClick} disabled={guest.portraitLoading || !!guest.portraitBase64} className={`py-2 bg-transparent border border-[var(--nn-cyan)] text-[var(--nn-cyan)] hover:shadow-[var(--nn-glow-cyan)] font-mono uppercase tracking-widest text-sm transition-shadow duration-300 ${(guest.portraitLoading || !!guest.portraitBase64) ? 'opacity-40 cursor-not-allowed' : ''}`}>
                {guest.portraitBase64 ? 'Confirmed' : 'Generate Portrait'}
            </button>
        ) : (
            <div className="relative group h-full">
                <button disabled className="w-full h-full py-2 bg-transparent border border-[var(--nn-muted)] text-[var(--nn-muted)] font-mono uppercase tracking-widest text-sm opacity-40 cursor-not-allowed">Portrait Locked</button>
                <div className="absolute bottom-full mb-2 w-max max-w-xs p-2 text-xs bg-[var(--nn-surface)] border border-[var(--nn-border)] text-center text-[var(--nn-text)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-none">Initiate Conspiracy first to unlock portraits</div>
            </div>
        )}
      </div>
      
      <div className="relative">
          <PortraitBox guest={guest} onRetry={handleGeneratePortraitClick} />
          {guest.portraitBase64 && (
              <p className="text-center text-[var(--nn-cyan)] tracking-widest text-xs uppercase mt-3">Identity Confirmed</p>
          )}
      </div>
    </div>
  );
};

export default OperativeCard;