import { useState } from "react";
import Header from "./Components/Header";
import Stats from "./Components/Stats";
import StudentTable from "./Components/StudentTable";
import AddStudentForm from "./Components/AddStudentForm";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Raju", score: 46 },
    { id: 2, name: "Bheem", score: 69 },
    { id: 3, name: "Chutki", score: 30 },
    { id: 4, name: "Raja Sahab", score: 99 },
  ]);

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score,
    };
    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: newScore } : s
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-gray-50 rounded-2xl p-6 shadow">
        <Header />
        <Stats students={students} />
        <StudentTable students={students} updateScore={updateScore} />
        <AddStudentForm addStudent={addStudent} />
      </div>
    </div>
  );
}