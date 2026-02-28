import React from 'react';

const MissionBrief = ({ setting, setSetting }) => {
  return (
    <div className="mb-12">
      <label htmlFor="mission-brief" className="block text-sm uppercase tracking-[0.3em] text-[var(--nn-pink)] mb-3">
        // Mission Brief: Describe your setting
      </label>
      <textarea
        id="mission-brief"
        value={setting}
        onChange={(e) => setSetting(e.target.value)}
        placeholder="A rain-slicked orbital station above a dying Earth... A neon-lit underground auction house for stolen memories..."
        className="w-full bg-[var(--nn-bg)] border border-[var(--nn-border)] rounded-none p-4 text-[var(--nn-text)] font-mono focus:outline-none focus:border-[var(--nn-pink)] focus:shadow-[var(--nn-glow-input)] transition-all duration-300"
        style={{ minHeight: '120px' }}
      />
    </div>
  );
};

export default MissionBrief;