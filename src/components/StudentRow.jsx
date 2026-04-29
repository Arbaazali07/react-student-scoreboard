function StudentRow({ student, updateScore }) {
  const isPass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td className={isPass ? "pass" : "fail"}>
        ● {isPass ? "PASS" : "FAIL"}
      </td>
      <td>
        <input
          type="number"
          defaultValue={student.score}
          onBlur={(e) =>
            updateScore(student.id, e.target.value)
          }
        />
        <button className="save-btn">SAVE</button>
      </td>
    </tr>
  );
}

export default StudentRow;