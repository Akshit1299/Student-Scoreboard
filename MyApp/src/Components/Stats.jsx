export default function Stats({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total === 0
      ? 0
      : (
          students.reduce((sum, s) => sum + s.score, 0) / total
        ).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-gray-200 p-4 rounded-xl text-center font-semibold shadow-sm">
        Total: {total}
      </div>
      <div className="bg-gray-200 p-4 rounded-xl text-center font-semibold shadow-sm">
        Passed: {passed}
      </div>
      <div className="bg-gray-200 p-4 rounded-xl text-center font-semibold shadow-sm">
        Avg Score: {avg}
      </div>
    </div>
  );
}