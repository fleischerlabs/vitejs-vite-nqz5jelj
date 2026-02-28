import React from 'react';

const RoleBadge = ({ role }) => {
  const styles = {
    suspect: 'border-[var(--nn-cyan)] text-[var(--nn-cyan)]',
    killer:
      'border-[var(--nn-pink)] text-[var(--nn-pink)] shadow-[var(--nn-glow-pink)]',
    victim: 'border-[var(--nn-muted)] text-[var(--nn-muted)]',
  };
  return (
    <span
      className={`border py-1 px-3 text-xs font-bold tracking-widest uppercase ${
        styles[role.toLowerCase()]
      }`}
    >
      {role}
    </span>
  );
};

const DossierCard = ({ dossier }) => (
  <div className="bg-[var(--nn-card)] border border-[var(--nn-border)] p-6 flex flex-col space-y-4">
    <div className="flex justify-between items-start">
      <h4 className="text-lg font-bold text-[var(--nn-text)] font-mono">
        {dossier.name}
      </h4>
      <RoleBadge role={dossier.role} />
    </div>
    <p className="text-[var(--nn-muted)] text-sm font-mono">{dossier.quirk}</p>

    {dossier.role.toLowerCase() === 'killer' && (
      <p className="text-xs text-[var(--nn-pink)] tracking-widest uppercase">
        CLASSIFIED: PRINT SEPARATELY
      </p>
    )}
    {dossier.role.toLowerCase() === 'victim' && (
      <p className="text-xs text-[var(--nn-muted)] tracking-widest uppercase">
        REASSIGNED: LEAD DETECTIVE
      </p>
    )}

    <div>
      <h5 className="text-[var(--nn-pink)] tracking-widest uppercase text-xs mb-1">
        Secret Motive
      </h5>
      <p className="text-sm text-[var(--nn-text)]">{dossier.secret_motive}</p>
    </div>
    <div>
      <h5 className="text-[var(--nn-pink)] tracking-widest uppercase text-xs mb-1">
        Alibi
      </h5>
      <p className="text-sm text-[var(--nn-text)]">{dossier.alibi}</p>
    </div>
    <div>
      <p className="text-xs text-[var(--nn-muted)] italic font-mono">
        // VISUAL PROFILE: {dossier.portrait_mood}
      </p>
    </div>
  </div>
);

const DossierPreviews = ({ dossiers }) => {
  const sortedDossiers = [...dossiers].sort(
    (a, b) => a.character_index - b.character_index
  );
  return (
    <section>
      <h2 className="text-2xl uppercase tracking-[0.3em] text-[var(--nn-pink)] mb-6 text-center">
        // Operative Dossiers
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedDossiers.map((dossier) => (
          <DossierCard key={dossier.character_index} dossier={dossier} />
        ))}
      </div>
    </section>
  );
};

export default DossierPreviews;
