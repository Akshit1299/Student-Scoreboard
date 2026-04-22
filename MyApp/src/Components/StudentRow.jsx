import { useState } from "react";

export default function StudentRow({ student, updateScore }) {
  const [newScore, setNewScore] = useState(student.score);

  const status = newScore >= 40 ? "PASS" : "FAIL";

  return (
    <div className="grid grid-cols-4 items-center gap-4 py-3 border-b">
      <span>{student.name}</span>

      <span>{student.score}</span>

      <span
        className={
          status === "PASS"
            ? "text-green-600 font-semibold"
            : "text-red-600 font-semibold"
        }
      >
        {status}
      </span>

      <div className="flex gap-2">
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(Number(e.target.value))}
          className="border rounded-lg px-2 py-1 w-full"
        />

        <button
          onClick={() => updateScore(student.id, newScore)}
          className="bg-indigo-500 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition"
        >
          SAVE
        </button>
      </div>
    </div>
  );
}