export function safeParseJSON(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    try {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        return JSON.parse(match[0]);
      }
    } catch {}

    return {
      score: {
        value: 0,
        label: "Parsing Failed",
        band: "Unknown",
        justification:
          "Ollama returned malformed JSON. Please retry analysis.",
        confidence: "low",
      },
      evidence: [],
      kpiMapping: [],
      gaps: [],
      followUpQuestions: [],
    };
  }
}