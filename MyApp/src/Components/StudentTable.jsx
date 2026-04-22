import StudentRow from "./StudentRow";

export default function StudentTable({ students, updateScore }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      
      <div className="grid grid-cols-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold p-4">
        <span>Name</span>
        <span>Score</span>
        <span>Status</span>
        <span>Update</span>
      </div>

      
      <div className="p-4 space-y-2">
        {students.map((student) => (
          <StudentRow
            key={student.id}
            student={student}
            updateScore={updateScore}
          />
        ))}
      </div>
    </div>
  );
}