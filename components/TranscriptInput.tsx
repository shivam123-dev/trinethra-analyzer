"use client";

import { useState } from "react";

export default function TranscriptInput({
  setResult,
  setLoading,
}: any) {
  const [transcript, setTranscript] = useState("");

  const handleAnalyze = async () => {
    if (!transcript.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ transcript }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow space-y-4">
      <textarea
        rows={14}
        className="w-full border rounded p-4"
        placeholder="Paste supervisor transcript here..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />

      <button
        onClick={handleAnalyze}
        className="px-6 py-3 bg-black text-white rounded"
      >
        Run Analysis
      </button>
    </div>
  );
}