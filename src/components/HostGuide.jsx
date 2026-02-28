import React, { useState } from 'react';

const AccordionItem = ({ round, title, children }) => {
  const [isOpen, setIsOpen] = useState(round === 1);
  return (
    <div className="border border-[var(--nn-border)] bg-[var(--nn-card)]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left"
      >
        <h4 className="text-lg uppercase tracking-[0.2em] text-[var(--nn-pink)]">
          {title}
        </h4>
        <span
          className={`transform transition-transform duration-300 text-[var(--nn-cyan)] ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          ▼
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="p-6 border-t border-[var(--nn-border)]">{children}</div>
      </div>
    </div>
  );
};

const HostGuide = ({ guide, rounds, killer, victim }) => {
  return (
    <section>
      <div className="inline-block bg-[var(--nn-pink)] text-black font-bold tracking-widest uppercase py-2 px-4 mb-6">
        Top Secret — Host Eyes Only
      </div>
      <div className="space-y-12">
        <div>
          <h3 className="text-xl uppercase tracking-[0.3em] text-[var(--nn-cyan)] mb-4">
            // Scene Setter
          </h3>
          <blockquote className="border-l-4 border-[var(--nn-cyan)] bg-[var(--nn-surface)] p-6 italic text-[var(--nn-text)]">
            {guide.scene_setter_speech}
          </blockquote>
        </div>

        <div>
          <h3 className="text-xl uppercase tracking-[0.3em] text-[var(--nn-cyan)] mb-4">
            // Round Timeline
          </h3>
          <div className="space-y-2">
            {rounds.map((r) => (
              <AccordionItem
                key={r.round_number}
                round={r.round_number}
                title={`Round ${r.round_number}: ${r.title}`}
              >
                <div className="space-y-6">
                  <p className="font-mono text-[var(--nn-text)]">
                    {r.host_narration}
                  </p>
                  <div>
                    <h5 className="text-[var(--nn-pink)] tracking-widest uppercase mb-2">
                      Host Actions
                    </h5>
                    <ul className="space-y-1 font-mono">
                      {guide.round_timeline[
                        r.round_number - 1
                      ].host_actions.map((action, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-[var(--nn-cyan)] mr-2">✓</span>{' '}
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-[var(--nn-pink)] tracking-widest uppercase mb-2">
                      Public Clues
                    </h5>
                    <ul className="space-y-2 font-mono list-disc list-inside">
                      {r.public_clues.map((clue) => (
                        <li key={clue.clue_id}>{clue.description}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 border-l-4 border-[var(--nn-pink)] bg-[var(--nn-surface)]">
                    <h5 className="text-[var(--nn-pink)] tracking-widest uppercase mb-2 text-sm">
                      Watch For
                    </h5>
                    <p className="font-mono text-sm">
                      {guide.round_timeline[r.round_number - 1].watch_for}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--nn-muted)] font-mono italic">
                      <span className="font-bold not-italic">
                        If players are stuck:
                      </span>{' '}
                      {
                        guide.round_timeline[r.round_number - 1]
                          .if_players_are_stuck
                      }
                    </p>
                  </div>
                </div>
              </AccordionItem>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl uppercase tracking-[0.3em] text-[var(--nn-cyan)] mb-4">
            // Logic Fact Sheet
          </h3>
          <div className="bg-[var(--nn-card)] border border-[var(--nn-border)] p-6">
            <ol className="list-decimal list-inside space-y-2 font-mono text-[var(--nn-text)]">
              <li>
                <strong>Victim:</strong> {victim.name}
              </li>
              <li>
                <strong>Killer:</strong> {killer.name}
              </li>
              {guide.logic_fact_sheet.map((fact, i) => (
                <li key={i}>{fact}</li>
              ))}
            </ol>
          </div>
        </div>

        <div>
          <h3 className="text-xl uppercase tracking-[0.3em] text-[var(--nn-cyan)] mb-4">
            // Killer's Confession
          </h3>
          <div className="bg-[var(--nn-bg)] border border-[var(--nn-pink)] shadow-[var(--nn-glow-pink)] p-6 font-mono">
            <p>"{guide.killers_confession_script}"</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl uppercase tracking-[0.3em] text-[var(--nn-cyan)] mb-4">
            // Final Accusation
          </h3>
          <div className="bg-[var(--nn-card)] border border-[var(--nn-cyan)] shadow-[var(--nn-glow-cyan)] p-6">
            <p className="font-mono">{guide.final_accusation_instructions}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HostGuide;
