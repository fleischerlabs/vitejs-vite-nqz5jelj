import React from 'react';

const PrintWarningModal = ({ onWait, onPrintAnyway, loadingCount }) => {
  return (
    <div className="fixed inset-0 bg-[var(--nn-bg)] bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-[var(--nn-card)] border border-[var(--nn-pink)] shadow-[var(--nn-glow-pink)] p-8 max-w-md w-full text-center">
        <h2 className="text-2xl uppercase tracking-[0.2em] text-[var(--nn-pink)] mb-4">Warning</h2>
        <p className="text-[var(--nn-text)] font-mono mb-6">
          {loadingCount} {loadingCount > 1 ? 'portraits are' : 'portrait is'} still uplink pending. Printing now may result in missing images.
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={onWait} className="py-3 px-6 bg-transparent border border-[var(--nn-cyan)] text-[var(--nn-cyan)] hover:shadow-[var(--nn-glow-cyan)] font-mono uppercase">
            Wait
          </button>
          <button onClick={onPrintAnyway} className="py-3 px-6 bg-[var(--nn-pink)] hover:brightness-125 text-black font-bold tracking-widest uppercase">
            Print Anyway
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintWarningModal;