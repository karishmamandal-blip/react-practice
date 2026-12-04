// Q2. Marks report with a pass mark prop   [MEDIUM | APPLY]
// Topics: Components, Props, filter() and map(), Conditions in JSX
//
// TASK:
// 1. Complete the MarksReport component. It receives ONE prop: passMark (a number).
//      a) Show an <h3> with:   Pass mark: <passMark>
//      b) Use filter() to make a new array called passedStudents that has only
//         the students whose marks are greater than or equal to passMark.
//      c) If passedStudents is NOT empty, show them in a <ul>.
//         Each <li> must look like:   Asha: 78
//         Use student.id as the key.
//      d) If passedStudents IS empty, do not show the <ul>.
//         Show a <p> with:   No student passed
//      e) At the end show a <p> with:   Passed: <count> / Total: <total>
// 2. In ReportPage, show MarksReport TWO times:
//      first with passMark={35}, then with passMark={95}.
//
// RULE: the same MarksReport component must work for any pass mark.
//       Do not write two different components.
//
// EXPECTED OUTPUT:
//   Pass mark: 35
//     • Asha: 78   • Ravi: 92   • Neha: 35   • Imran: 64
//   Passed: 4 / Total: 5
//
//   Pass mark: 95
//   No student passed
//   Passed: 0 / Total: 5


const students = [
  { id: 1, name: "Asha", marks: 78 },
  { id: 2, name: "Ravi", marks: 92 },
  { id: 3, name: "Karan", marks: 28 },
  { id: 4, name: "Neha", marks: 35 },
  { id: 5, name: "Imran", marks: 64 },
];

function MarksReport({ passMark }) {
  const passedStudents = students.filter(
    (student) => student.marks >= passMark
  );

  return (
    <div>
      <h3>Pass mark: {passMark}</h3>

      {passedStudents.length > 0 ? (
        <ul>
          {passedStudents.map((student) => (
            <li key={student.id}>
              {student.name}: {student.marks}
            </li>
          ))}
        </ul>
      ) : (
        <p>No student passed</p>
      )}

      <p>
        Passed: {passedStudents.length} / Total: {students.length}
      </p>
    </div>
  );
}

function ReportPage() {
  return (
    <div>
      <MarksReport passMark={35} />
      <MarksReport passMark={95} />
    </div>
  );
}

export default ReportPage;
