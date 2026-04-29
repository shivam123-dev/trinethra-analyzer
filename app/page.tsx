"use client";

import { useState } from "react";
import TranscriptInput from "@/components/TranscriptInput";
import EvidenceSection from "@/components/EvidenceSection";
import ScoreSection from "@/components/ScoreSection";
import KPISection from "@/components/KPISection";
import GapSection from "@/components/GapSection";
import FollowupSection from "@/components/FollowupSection";

export default function Home() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    return (
        <main className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto space-y-6">
                <h1 className="text-3xl font-bold">
                    Trinethra Supervisor Feedback Analyzer
                </h1>

                <TranscriptInput
                    setResult={setResult}
                    setLoading={setLoading}
                />

                {loading && (
                    <div className="p-4 bg-white rounded shadow">
                        Running analysis with Ollama...
                    </div>
                )}

                {result && (
                    <div className="space-y-6">
                        <ScoreSection score={result.score} />
                        <EvidenceSection evidence={result.evidence} />
                        <KPISection kpis={result.kpiMapping} />
                        <GapSection gaps={result.gaps} />
                        <FollowupSection questions={result.followUpQuestions} />
                    </div>
                )}
            </div>
        </main>
    );
}