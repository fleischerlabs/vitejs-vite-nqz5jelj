import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MissionBrief from './components/MissionBrief';
import OperativeRoster from './components/OperativeRoster';
import GenerateConspiracyButton from './components/GenerateConspiracyButton';
import MysteryOutput from './components/MysteryOutput';
import GenerationError from './components/GenerationError';
import PrintTemplate from './components/PrintTemplate';
import PrintWarningModal from './components/PrintWarningModal';
import { names, quirks } from './data/cyberpunkCharacters';

const API_KEY = "AIzaSyC-Rr3lhQL6rKvtRfwMO2Vjpo3YvpcducE";

const buildMysteryPrompt = (guestCount, setting, guests) => {
    const characterList = guests.map((g, i) => `${i}: ${g.name} — ${g.quirk}`).join('\n');

    return `--- SYSTEM INSTRUCTION ---
You are a professional murder mystery writer and game designer. You generate complete, internally consistent murder mystery party kits. You must enforce the following logical constraints without exception:
1. No two characters may share the same alibi location in the same round.
2. Every public clue must implicate a specific character or piece of evidence — no vague clues.
3. The killer's false alibi must be specifically and explicitly broken by a named piece of evidence in Round 3. Name both the alibi and the evidence that breaks it.
4. The killer's guilt must be provable by the end of Round 4 but not obvious before Round 3.
5. Each private clue must change the recipient's understanding of a previously established fact — not introduce entirely new information.
6. The solution must be reachable through logic alone — no leap of faith required.
--- END SYSTEM INSTRUCTION ---

--- USER PROMPT ---
Generate a complete murder mystery kit for ${guestCount} players set in: "${setting}".

The characters are:
${characterList}

Randomly select one of these themes: Greed, Betrayal, Revenge, Jealousy, or Sacrifice.

Select one character as the VICTIM (cannot be the killer). 
Select one character as the KILLER (cannot be the victim).
The remaining characters are SUSPECTS.

GAME STRUCTURE — 4 Rounds of approximately 15 minutes each:
- Round 1 (The Discovery): The victim is found. Initial alibis are established. Clues suggest 2-3 suspects have motive. No clue should point directly at the killer yet.
- Round 2 (The Investigation): New evidence surfaces. One non-killer alibi is exposed as a lie (for reasons unrelated to the murder — they were hiding something else). A private clue to one specific suspect recontextualizes a Round 1 clue.
- Round 3 (The Confrontation): The killer's false alibi is broken by a specific named piece of physical evidence revealed publicly. The killer must now deflect. Each suspect receives a private clue that points the evidence chain toward the killer without naming them.
- Round 4 (The Accusation): Players discuss and vote on the killer. The host then reveals the full solution.

DOSSIER RULES:
- The KILLER's dossier must: confirm they are the killer, state their exact motive and method, provide their false alibi verbatim, and name the Round 3 evidence that breaks it so they can prepare a deflection. Instruct them to act naturally suspicious of others.
- All SUSPECT dossiers must: provide a genuine secret that makes them look suspicious but confirms they did not commit the murder. Their alibi must be true but initially unverifiable. Their secret must be something they would plausibly want to hide.
- The VICTIM's entry is for the host record only — the victim player will be assigned the Lead Detective role at the table.
- NO dossier except the killer's may name the killer.
- Each Moral Dilemma must name the specific round it triggers in and describe exactly what the character must choose between.

Return ONLY a valid JSON object matching this exact schema.
No markdown, no explanation, no text outside the JSON:

{
  "theme": "string",
  "victim": { "character_index": "number", "name": "string", "cause_of_death": "string", "discovery_location": "string" },
  "killer": { "character_index": "number", "name": "string", "motive": "string", "method": "string", "false_alibi": "string", "alibi_broken_by": "string" },
  "rounds": [ { "round_number": "number", "title": "string", "duration_minutes": 15, "host_narration": "string", "public_clues": [ { "clue_id": "string", "description": "string", "implicates_character_index": "number | null" } ], "private_clues": [ { "recipient_index": "number", "clue": "string", "instruction": "string" } ] } ],
  "host_guide": { "scene_setter_speech": "string", "round_timeline": [ { "round_number": "number", "host_actions": ["string"], "watch_for": "string", "if_players_are_stuck": "string" } ], "logic_fact_sheet": ["string"], "killers_confession_script": "string", "final_accusation_instructions": "string" },
  "dossiers": [ { "character_index": "number", "name": "string", "quirk": "string", "role": "killer | suspect | victim", "secret_motive": "string", "alibi": "string", "moral_dilemma": "string", "moral_dilemma_round": "number", "is_killer": "boolean", "private_notes": "string", "portrait_mood": "string" } ]
}

NOTE: portrait_mood is a short evocative phrase (max 15 words) describing how this character should look in their AI-generated portrait, informed by their role and psychology. Examples: 
'haunted and calculating, concealing guilt behind cold eyes',
'nervous innocence masking a dangerous secret',
'ruthless ambition dressed in corporate polish',
'grieving and volatile, loyalty pushed past its limit'
--- END USER PROMPT ---`;
};

function App() {
  const [setting, setSetting] = useState('');
  const [guestCount, setGuestCount] = useState(4);
  const [guests, setGuests] = useState([]);
  
  const [mysteryKit, setMysteryKit] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState(null);

  const [printReady, setPrintReady] = useState(false);
  const [showPrintWarning, setShowPrintWarning] = useState(false);
  const [isUplinkingAll, setIsUplinkingAll] = useState(false);
  const [uplinkProgress, setUplinkProgress] = useState(0);
  
  useEffect(() => {
    if (printReady) {
      const handleAfterPrint = () => {
        setPrintReady(false);
      };
      const printTimeout = setTimeout(() => {
        window.addEventListener('afterprint', handleAfterPrint);
        window.print();
      }, 300);
      return () => {
        clearTimeout(printTimeout);
        window.removeEventListener('afterprint', handleAfterPrint);
      };
    }
  }, [printReady]);

  useEffect(() => {
    setGuests(currentGuests => {
      return Array.from({ length: guestCount }, (_, i) => {
        return currentGuests[i] || {
          id: i,
          name: '',
          quirk: '',
          portraitBase64: null,
          portraitMimeType: null,
          portraitLoading: false,
          portraitError: null,
        };
      });
    });
  }, [guestCount]);

  const updateGuest = (index, updates) => {
    setGuests(currentGuests => 
      currentGuests.map((guest, i) => i === index ? { ...guest, ...updates } : guest)
    );
  };
  
  const handleGuestChange = (index, field, value) => {
    updateGuest(index, { [field]: value });
  };

  const handleRandomize = (index) => {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomQuirk = quirks[Math.floor(Math.random() * quirks.length)];
    updateGuest(index, { name: randomName, quirk: randomQuirk });
  };

  const handleInitiateConspiracy = async () => {
    if (!API_KEY) {
      setGenerationError("API Key not found. Please set VITE_GEMINI_API_KEY in your .env.local file.");
      return;
    }
    setIsGenerating(true);
    setGenerationError(null);
    setMysteryKit(null);

    const prompt = buildMysteryPrompt(guestCount, setting, guests);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 65536,
          }
        })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      const rawText = data.candidates[0].content.parts[0].text;
      const cleanJsonText = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      const parsedKit = JSON.parse(cleanJsonText);
      setMysteryKit(parsedKit);
    } catch (error) {
      console.error("API or Parsing failed:", error);
      setGenerationError(error.message || "An unknown error occurred during conspiracy generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGeneratePortrait = async (index) => {
    const guest = guests[index];
    if (!mysteryKit) return;
    const dossier = mysteryKit.dossiers.find(d => d.character_index === guest.id);
    if (!dossier) return;

    updateGuest(index, { portraitLoading: true, portraitError: null });

    const prompt = `Generate a portrait image. Cyberpunk digital painting style, neon noir aesthetic, dark background with dramatic pink and cyan rim lighting. Character name: ${guest.name}. Personality: ${guest.quirk}. Mood and demeanor: ${dossier.portrait_mood}. Dramatic close-up, rain-slicked city reflected in eyes, hyper-detailed, cinematic. No text, no logos, no watermarks. Square format.`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ["TEXT", "IMAGE"], temperature: 1.0 }
        })
      });

      if (response.status === 429) {
        updateGuest(index, { portraitError: 'RATE_LIMIT' });
        setTimeout(() => handleGeneratePortrait(index), 10000);
        return;
      }
      if (!response.ok) throw new Error('SIGNAL_LOST');

      const data = await response.json();
      const imagePart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData);

      if (imagePart) {
        updateGuest(index, {
          portraitBase64: imagePart.inlineData.data,
          portraitMimeType: imagePart.inlineData.mimeType,
          portraitLoading: false,
        });
      } else {
        throw new Error('UPLINK_BLOCKED');
      }
    } catch (error) {
      updateGuest(index, { portraitLoading: false, portraitError: error.message });
    }
  };

  const handleUplinkAll = async () => {
    setIsUplinkingAll(true);
    setUplinkProgress(0);
    for (let i = 0; i < guests.length; i++) {
        if (!guests[i].portraitBase64) {
            setUplinkProgress(i + 1);
            await handleGeneratePortrait(i);
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
    setUplinkProgress(guests.length);
    setIsUplinkingAll(false);
  };
  
  const prepAndTriggerPrint = (force = false) => {
    const portraitsLoading = guests.some(g => g.portraitLoading);
    if (portraitsLoading && !force) {
      setShowPrintWarning(true);
      return;
    }
    setShowPrintWarning(false);
    setPrintReady(true);
  };
  
  const readyGuestCount = guests.filter(g => g.name.trim() !== '' && g.quirk.trim() !== '').length;
  const anyPortraitLoading = guests.some(g => g.portraitLoading);
  const allPortraitsDone = mysteryKit && guests.every(g => g.portraitBase64 || g.portraitError);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      {printReady && <PrintTemplate kit={mysteryKit} guests={guests} />}
      
      {showPrintWarning && 
        <PrintWarningModal 
          onWait={() => setShowPrintWarning(false)}
          onPrintAnyway={() => prepAndTriggerPrint(true)}
          loadingCount={guests.filter(g => g.portraitLoading).length}
        />
      }

      <Header />
      <main>
        {!mysteryKit && !generationError && (
          <>
            <MissionBrief setting={setting} setSetting={setSetting} />
            <OperativeRoster
              guests={guests}
              setGuestCount={setGuestCount}
              onGuestChange={handleGuestChange}
              onRandomize={handleRandomize}
              onGeneratePortrait={handleGeneratePortrait}
              mysteryKit={mysteryKit}
            />
          </>
        )}
        
        {mysteryKit && (
             <OperativeRoster
                guests={guests}
                setGuestCount={setGuestCount}
                onGuestChange={handleGuestChange}
                onRandomize={handleRandomize}
                onGeneratePortrait={handleGeneratePortrait}
                onUplinkAll={handleUplinkAll}
                isUplinkingAll={isUplinkingAll}
                uplinkProgress={uplinkProgress}
                allPortraitsDone={allPortraitsDone}
                anyPortraitLoading={anyPortraitLoading}
                mysteryKit={mysteryKit}
            />
        )}
        
        {generationError && <GenerationError onRetry={() => { setGenerationError(null); setIsGenerating(false);}} message={generationError} />}
        
        {!mysteryKit && !generationError && (
          <GenerateConspiracyButton
            isGenerating={isGenerating}
            readyGuestCount={readyGuestCount}
            onClick={handleInitiateConspiracy}
          />
        )}
        
        {mysteryKit && <MysteryOutput kit={mysteryKit} onPrint={prepAndTriggerPrint} />}
      </main>
    </div>
  );
}

export default App;