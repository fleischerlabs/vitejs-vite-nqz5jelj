import React from 'react';

const GenerationError = ({ onRetry, message }) => {
  return (
    <div className="my-12 p-8 border border-[var(--nn-pink)] shadow-[var(--nn-glow-pink)] bg-[var(--nn-card)] text-center">
      <h3 className="text-2xl text-[var(--nn-pink)] uppercase tracking-[0.3em] mb-4">
        Signal Corrupted
      </h3>
      <p className="text-[var(--nn-text)] font-mono mb-6 max-w-2xl mx-auto">
        {message || 'An unknown error occurred during conspiracy generation.'}
      </p>
      <button
        onClick={onRetry}
        className="py-3 px-8 bg-[var(--nn-pink)] hover:brightness-125 text-black font-bold tracking-widest uppercase transition-all duration-300"
      >
        Retry Uplink
      </button>
    </div>
  );
};

export default GenerationError;