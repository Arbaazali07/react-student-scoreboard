import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
 const [students, setStudents] = useState([
  { id: 1, name: "Arbaaz", score: 78 },
  { id: 2, name: "Vansh", score: 45 },
  { id: 3, name: "Shivanjai", score: 90 },
  { id: 4, name: "Arshad", score: 32 }
]);

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: Number(newScore) } : s
      )
    );
  };

  const addStudent = (name, score) => {
    setStudents([
      ...students,
      { id: Date.now(), name, score: Number(score) }
    ]);
  };

  const total = students.length;
  const passed = students.filter(s => s.score >= 40).length;
  const avg = Math.round(
    students.reduce((a, b) => a + b.score, 0) / total
  );

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />

      {/* STATS */}
      <div className="stats">
        <div className="card">TOTAL<br /><span>{total}</span></div>
        <div className="card">PASSED<br /><span>{passed}</span></div>
        <div className="card">AVG SCORE<br /><span>{avg}</span></div>
      </div>

      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;