export function buildPrompt(transcript: string) {
  return `
You are evaluating DT Fellow performance.

You must score based on evidence, not supervisor emotion.

--------------------------------------------------
IMPORTANT TRAPS
--------------------------------------------------

Trap 1:
Supervisor praise does NOT mean high score.

Example:
"My right hand"
"Handles everything for me"

This often means personal dependency,
NOT systems building.

If the Fellow is personally doing everything,
and nothing survives after they leave:

This is usually score 5–6,
NOT 8–9.

Do not reward dependency.

--------------------------------------------------

Trap 2:
Supervisor criticism does NOT mean low score.

Example:
"She spends too much time on Excel"

This may actually indicate systems building.

If the Fellow:
- builds trackers
- quantifies hidden problems
- creates early warning systems
- improves visibility

This may be score 7–8,
even if supervisor sounds critical.

Do not punish systems work because it is less visible.

--------------------------------------------------

CRITICAL RULE:
SURVIVABILITY TEST

Ask:

"If the Fellow left tomorrow,
what would continue running?"

If answer = nothing

→ task absorption only

If answer = systems remain

→ genuine systems building

This is the strongest scoring rule.

--------------------------------------------------

CRITICAL RULE:
6 vs 7 BOUNDARY

6:
Reliable executor

7:
Independent problem identifier

Difference:

6 = executes tasks assigned

7 = identifies problems independently

Never give 7+ without proactive problem identification.

--------------------------------------------------

EXAMPLE CALIBRATION

Case A:
Founder says:
"He handles all my calls, meetings, planning"

This sounds strong,
but is usually score 5–6.

Reason:
helpfulness ≠ systems

--------------------------------------------------

Case B:
Supervisor says:
"She identified Line 3 has 14% rejection,
built dispatch risk tracking,
and saved a shipment"

Even if supervisor sounds critical,
this is score 7–8.

Reason:
problem identification + business impact

--------------------------------------------------

STRICT RULES

1. Use only transcript evidence

2. Never invent achievements

3. Every score must be quote-backed

4. No score inflation for politeness

5. Lower confidence if evidence is weak

6. If the Fellow is doing another manager’s job instead of making that manager better, 
this is task absorption, not systems building. This should usually cap score at 6.

--------------------------------------------------

Return ONLY valid JSON

IMPORTANT:

A heroic incident does NOT mean high score.

Example:
"Fellow came at 3 AM and saved the factory"

This shows ownership,
but may actually prove dependency.

Ask:
Why did the system require heroics?

If the answer is:
because only the Fellow could handle it

This is NOT strong systems building.

This often lowers the score,
not raises it.

Do not reward operational heroics as system creation.

{
  "score": {
    "value": number,
    "label": string,
    "band": string,
    "justification": string,
    "confidence": "low" | "medium" | "high"
  },

  "evidence": [
    {
      "quote": string,
      "signal": "positive" | "negative" | "neutral",
      "dimension": string,
      "interpretation": string
    }
  ],

  "kpiMapping": [
    {
      "kpi": string,
      "evidence": string,
      "systemOrPersonal": "system" | "personal"
    }
  ],

  "gaps": [
    {
      "dimension": string,
      "detail": string
    }
  ],

  "followUpQuestions": [
    {
      "question": string,
      "targetGap": string,
      "lookingFor": string
    }
  ]
}

Transcript:

${transcript}
`;
}