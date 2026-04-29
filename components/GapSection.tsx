export default function GapSection({ gaps }: any) {
  if (!gaps?.length) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Gap Analysis
      </h2>

      <div className="space-y-4">
        {gaps.map((gap: any, index: number) => (
          <div
            key={index}
            className="border rounded p-4"
          >
            <p>
              <span className="font-semibold">Dimension:</span>{" "}
              {gap.dimension}
            </p>

            <p>
              <span className="font-semibold">Detail:</span>{" "}
              {gap.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}