export default function EvidenceSection({ evidence }: any) {
  if (!evidence?.length) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Extracted Evidence
      </h2>

      <div className="space-y-4">
        {evidence.map((item: any, index: number) => (
          <div
            key={index}
            className="border rounded p-4 bg-gray-50"
          >
            <p className="italic text-gray-800 mb-2">
              "{item.quote}"
            </p>

            <div className="text-sm space-y-1">
              <p>
                <span className="font-semibold">Signal:</span>{" "}
                {item.signal}
              </p>

              <p>
                <span className="font-semibold">Dimension:</span>{" "}
                {item.dimension}
              </p>

              <p>
                <span className="font-semibold">
                  Interpretation:
                </span>{" "}
                {item.interpretation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}