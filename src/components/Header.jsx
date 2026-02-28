import React from 'react';

const Header = () => {
  return (
    <header className="text-center py-12">
      <h1
        className="text-7xl font-bold tracking-widest text-[var(--nn-pink)]"
        style={{ textShadow: 'var(--nn-glow-pink)' }}
      >
        NEON NOIR
      </h1>
      <h2 className="text-2xl mt-2 font-mono text-[var(--nn-cyan)] tracking-[0.2em]">
        Murder Mystery Architect
      </h2>
      <p className="text-sm mt-4 text-[var(--nn-muted)] tracking-[0.4em] uppercase">
        Classify. Deceive. Confess.
      </p>
    </header>
  );
};

export default Header;
