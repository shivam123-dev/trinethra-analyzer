export default function KPISection({ kpis }: any) {
  if (!kpis?.length) return null;

  const formatEvidence = (evidence: any) => {
    if (typeof evidence === "string") return evidence;

    if (typeof evidence === "object" && evidence !== null) {
      if (evidence.quote) return evidence.quote;

      return JSON.stringify(evidence);
    }

    return "No evidence available";
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        KPI Mapping
      </h2>

      <div className="space-y-4">
        {kpis.map((item: any, index: number) => (
          <div
            key={index}
            className="border rounded p-4"
          >
            <p>
              <span className="font-semibold">KPI:</span>{" "}
              {item.kpi}
            </p>

            <p>
              <span className="font-semibold">Evidence:</span>{" "}
              {formatEvidence(item.evidence)}
            </p>

            <p>
              <span className="font-semibold">
                System or Personal:
              </span>{" "}
              {item.systemOrPersonal || "Unknown"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}