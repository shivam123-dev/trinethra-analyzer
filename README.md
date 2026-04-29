# Trinethra — Supervisor Feedback Analyzer

AI-assisted analysis tool for DT Fellow supervisor feedback using local LLMs via Ollama.

Built as part of the DeepThought Software Developer Internship assignment.

---

# Problem Statement

DeepThought psychology interns manually analyze 10–15 minute supervisor feedback calls to assess Fellow performance.

Current workflow:
- Read transcript manually
- Extract behavioral evidence
- Map to 1–10 rubric
- Identify missing assessment dimensions
- Suggest follow-up questions

This takes 45–60 minutes per transcript.

The goal of this tool is to reduce that to ~10 minutes by generating a structured draft analysis that the intern can review, edit, and finalize.

Important:
The tool does NOT replace human judgment.
The AI suggests.
The intern decides.

---

# What This App Does

Input:
- Paste supervisor transcript

Processing:
- Sends transcript to local Ollama model (`llama3.2`)
- Uses prompt-engineered evaluation logic based on:
  - DT Fellow rubric
  - KPI definitions
  - survivability test
  - supervisor bias correction
  - 6 vs 7 critical boundary

Output:
1. Extracted Evidence
2. Suggested Rubric Score (1–10)
3. KPI Mapping
4. Gap Analysis
5. Suggested Follow-up Questions

---

# Tech Stack

Frontend:
- Next.js
- Tailwind CSS
- TypeScript

Backend:
- Next.js API Routes

LLM:
- Ollama (local)
- Model: `llama3.2`

Other:
- Axios

---

# Why I Chose llama3.2

I selected `llama3.2` because:

- Runs reliably on standard laptops (8GB+ RAM)
- Good balance of speed + reasoning quality
- Strong enough for structured rubric analysis
- Fast enough for repeated testing with sample transcripts

Larger models improved reasoning slightly but slowed iteration significantly during development.

For this assignment, speed + consistency was a better tradeoff than model size.

---

# Setup Instructions

## 1. Clone Repo

```bash
git clone <your-github-link>
cd trinethra-analyzer