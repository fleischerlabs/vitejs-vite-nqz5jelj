import React from 'react';

const PrintTemplate = ({ kit, guests }) => {
    if (!kit) return null;

    const { host_guide, rounds, killer, victim, dossiers } = kit;
    
    const sortedDossiers = [...dossiers].sort((a, b) => {
        if (a.role === 'killer') return 1;
        if (b.role === 'killer') return -1;
        return a.character_index - b.character_index;
    });

    const getPortrait = (characterIndex) => {
        const guest = guests.find(g => g.id === characterIndex);
        if (guest && guest.portraitBase64) {
            return {
                src: `data:${guest.portraitMimeType};base64,${guest.portraitBase64}`,
                alt: `Portrait of ${guest.name}`
            };
        }
        return null;
    }

    const styles = {
        page: { pageBreakAfter: 'always', backgroundColor: 'var(--nn-bg)', color: 'var(--nn-text)', fontFamily: 'monospace', padding: '1.5rem', fontSize: '11px', lineHeight: '1.5' },
        h1: { color: 'var(--nn-pink)', fontFamily: 'monospace', borderBottom: '1px solid var(--nn-border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.2em' },
        h2: { color: 'var(--nn-cyan)', marginTop: '1.5rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--nn-border)', paddingBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.1em' },
        p: { marginBottom: '1rem' },
        ul: { listStyle: 'disc', paddingLeft: '20px', marginBottom: '1rem' },
        li: { marginBottom: '0.25rem' },
        watermarkContainer: { position: 'relative', overflow: 'hidden' },
        watermark: { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-45deg)', fontSize: '10rem', color: 'var(--nn-pink)', opacity: 0.07, pointerEvents: 'none', zIndex: 0, fontWeight: 'bold' },
        portrait: { float: 'right', marginLeft: '1rem', marginBottom: '1rem', width: '180px', height: '180px', objectFit: 'cover', border: '2px solid var(--nn-cyan)' },
        noPortrait: { float: 'right', marginLeft: '1rem', marginBottom: '1rem', width: '180px', height: '180px', border: '1px solid var(--nn-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--nn-muted)', fontFamily: 'monospace' },
        killerBox: { marginTop: '2rem', padding: '1rem', border: '2px solid var(--nn-pink)', backgroundColor: 'var(--nn-surface)' },
        killerHeader: { color: 'var(--nn-pink)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '1rem' },
    };

    return (
        <div id="print-template-wrapper">
              <div id="print-template">
                <style>{`
                @media print {
                @page { size: A4; margin: 20mm; }
                .print-page { page-break-after: always; }
                * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    }
                `}</style>
                
                {/* PAGE 1: HOST GUIDE */}
                <div className="print-page" style={{...styles.page, ...styles.watermarkContainer}}>
                    <div style={styles.watermark}>TOP SECRET</div>
                    <div style={{position: 'relative', zIndex: 1}}>
                        <h1 style={styles.h1}>Neon Noir // Host Master Guide</h1>
                        <h2 style={styles.h2}>Scene Setter</h2>
                        <p style={styles.p}><em>{host_guide.scene_setter_speech}</em></p>
                        
                        <h2 style={styles.h2}>Round Timeline & Clues</h2>
                        {rounds.map(round => (
                            <div key={round.round_number}>
                                <h3 style={{color: 'var(--nn-pink)', marginTop: '1rem'}}>Round {round.round_number}: {round.title}</h3>
                                <p style={styles.p}><strong>Host Narration:</strong> <em>{round.host_narration}</em></p>
                                <h4 style={{color: 'var(--nn-text)'}}>Public Clues:</h4>
                                <ul style={styles.ul}>{round.public_clues.map(c => <li key={c.clue_id} style={styles.li}>{c.description}</li>)}</ul>
                                <h4 style={{color: 'var(--nn-text)'}}>Private Clues:</h4>
                                <ul style={styles.ul}>{round.private_clues.map((c, i) => <li key={i} style={styles.li}><strong>To {dossiers[c.recipient_index].name}:</strong> "{c.clue}"</li>)}</ul>
                            </div>
                        ))}

                        <h2 style={styles.h2}>Logic Fact Sheet</h2>
                        <ul style={styles.ul}>{host_guide.logic_fact_sheet.map((fact, i) => <li key={i}>{fact}</li>)}</ul>

                        <h2 style={styles.h2}>Killer's Confession Script</h2>
                        <p style={{...styles.p, border: '1px solid var(--nn-pink)', padding: '1rem'}}><strong>({killer.name}):</strong> "{host_guide.killers_confession_script}"</p>

                        <h2 style={styles.h2}>Final Accusation</h2>
                        <p style={styles.p}>{host_guide.final_accusation_instructions}</p>
                    </div>
                </div>

                {/* DOSSIER PAGES */}
                {sortedDossiers.map(dossier => {
                    const portrait = getPortrait(dossier.character_index);

                    // Special page for Victim
                    if (dossier.role === 'victim') {
                        return (
                             <div key={dossier.character_index} className="print-page" style={styles.page}>
                                <h1 style={styles.h1}>Operative Dossier // {dossier.name} // Deceased</h1>
                                <p style={{fontSize: '14px', lineHeight: '2'}}>YOUR CHARACTER HAS BEEN MURDERED.</p>
                                <p style={{fontSize: '14px', lineHeight: '2'}}>YOU ARE NOW THE <strong>LEAD DETECTIVE</strong>.</p>
                                <ul style={{...styles.ul, marginTop: '2rem', fontSize: '12px'}}>
                                    <li>You were found at: {victim.discovery_location}.</li>
                                    <li>You died from: {victim.cause_of_death}.</li>
                                    <li>As Lead Detective, you may ask any player one direct question per round.</li>
                                    <li>You cannot be accused of the murder.</li>
                                    <li>Your new goal: work with the other operatives to identify the killer.</li>
                                </ul>
                            </div>
                        )
                    }

                    // Standard page for Suspects and Killer
                    return (
                        <div key={dossier.character_index} className="print-page" style={styles.page}>
                            <h1 style={styles.h1}>Operative Dossier // {dossier.name}</h1>
                            {portrait ? <img src={portrait.src} alt={portrait.alt} className="print-portrait" style={styles.portrait} /> : <div style={styles.noPortrait}>NO IMAGE ON FILE</div>}
                            
                            <p style={{marginBottom: '2rem'}}><strong>ROLE:</strong> <span style={{ color: dossier.is_killer ? 'var(--nn-pink)' : 'var(--nn-cyan)'}}>{dossier.role.toUpperCase()}</span></p>

                            <h2 style={styles.h2}>Secret Motive</h2>
                            <p style={styles.p}>{dossier.secret_motive}</p>

                            <h2 style={styles.h2}>Your Alibi</h2>
                            <p style={styles.p}>{dossier.alibi}</p>

                            <h2 style={styles.h2}>Moral Dilemma (Round {dossier.moral_dilemma_round})</h2>
                            <p style={styles.p}>{dossier.moral_dilemma}</p>

                            <h2 style={styles.h2}>Your Objectives by Round</h2>
                            {rounds.map(r => {
                                const privateClue = r.private_clues.find(pc => pc.recipient_index === dossier.character_index);
                                return <p key={r.round_number}><strong>Round {r.round_number}:</strong> {privateClue ? privateClue.instruction : 'No private directive this round.'}</p>
                            })}

                            {dossier.is_killer && (
                                <div className="print-killer-box" style={styles.killerBox}>
                                    <h3 style={styles.killerHeader}>CLASSIFIED: YOUR TRUE MISSION (DO NOT SHOW THIS TO ANYONE)</h3>
                                    <ul style={styles.ul}>
                                        <li><strong>Your Motive:</strong> {killer.motive}</li>
                                        <li><strong>Your Method:</strong> {killer.method}</li>
                                        <li><strong>Your False Alibi:</strong> "{killer.false_alibi}"</li>
                                        <li><strong>What Breaks Your Alibi in Round 3:</strong> {killer.alibi_broken_by}</li>
                                    </ul>
                                    <p><strong>Instruction:</strong> When your alibi is broken in Round 3, immediately deflect toward the operative with the most visible motive. You knew about the evidence — claim it was planted to frame you.</p>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default PrintTemplate;