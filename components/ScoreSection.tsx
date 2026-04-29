export default function ScoreSection({ score }: any) {
  if (!score) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Suggested Rubric Score
      </h2>

      <div className="space-y-3">
        <p>
          <span className="font-semibold">Score:</span>{" "}
          {score.value}/10
        </p>

        <p>
          <span className="font-semibold">Label:</span>{" "}
          {score.label}
        </p>

        <p>
          <span className="font-semibold">Confidence:</span>{" "}
          {score.confidence}
        </p>

        <div>
          <p className="font-semibold mb-1">Justification</p>
          <p className="text-gray-700 leading-relaxed">
            {score.justification}
          </p>
        </div>
      </div>
    </div>
  );
}