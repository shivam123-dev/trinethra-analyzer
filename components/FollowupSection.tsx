export default function FollowupSection({
  questions,
}: any) {
  if (!questions?.length) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Suggested Follow-up Questions
      </h2>

      <div className="space-y-4">
        {questions.map((item: any, index: number) => (
          <div
            key={index}
            className="border rounded p-4"
          >
            <p className="font-medium">
              {index + 1}. {item.question}
            </p>

            <p className="text-sm mt-2">
              <span className="font-semibold">
                Target Gap:
              </span>{" "}
              {item.targetGap}
            </p>

            <p className="text-sm">
              <span className="font-semibold">
                Looking For:
              </span>{" "}
              {item.lookingFor}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}