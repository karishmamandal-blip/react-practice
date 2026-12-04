// Q10. Search, filter and sort a list   [HARD | APPLY]
// Topics: State, Controlled inputs (input + select), filter(), map(), Conditions
//
// TASK:
// 1. Make 3 state variables:
//      search    : starts as ""      (text in the search box)
//      branch    : starts as "All"   (value of the branch dropdown)
//      sortOrder : starts as "none"  (value of the sort dropdown)
// 2. Make these 3 controlled inputs:
//      a) <input placeholder="Search by name">  controlled by search
//      b) <select> controlled by branch with options:  All, CSE, ECE, ME
//      c) <select> controlled by sortOrder with options (value : text):
//           "none" : "No sorting"
//           "high" : "Marks: high to low"
//           "low"  : "Marks: low to high"
// 3. Calculate visibleStudents from the students array, in this order:
//      a) keep students whose name includes the search text,
//         IGNORING upper and lower case ("ASH" and "ash" both find "Asha")
//         and ignoring spaces at the start and end of the search text
//      b) if branch is not "All", keep only students of that branch
//      c) if sortOrder is "high" or "low", sort by marks.
//         Sort a COPY ([...array].sort(...)), never the original students array.
// 4. Show a <p>:   Showing <visible count> of <total count> students
// 5. Show visibleStudents in a <ul>. Each <li> (key = id):
//      <name> (<branch>) - <marks>
//    If no student matches, show a <p> with:   No students match your filters
//    instead of the <ul>.
// 6. Add a "Reset filters" button that sets all 3 states back to their start values.
//
// RULE: do NOT store visibleStudents in state. Calculate it on every render
//       from search, branch and sortOrder.
//
// EXPECTED BEHAVIOUR:
//   Branch "CSE" + sort "high" : Ravi (92), Asha (78), Divya (55)
//   Search "  ar  "            : Karan and Arjun
//   Search "zzz"               : "No students match your filters", "Showing 0 of 8 students"


import { useState } from "react";

const students = [
  { id: 1, name: "Asha", branch: "CSE", marks: 78 },
  { id: 2, name: "Ravi", branch: "CSE", marks: 92 },
  { id: 3, name: "Karan", branch: "ECE", marks: 48 },
  { id: 4, name: "Neha", branch: "ME", marks: 81 },
  { id: 5, name: "Imran", branch: "ECE", marks: 67 },
  { id: 6, name: "Divya", branch: "CSE", marks: 55 },
  { id: 7, name: "Arjun", branch: "ME", marks: 39 },
  { id: 8, name: "Sneha", branch: "ECE", marks: 88 },
];

function StudentDirectory() {
  // 1. State variables
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");

  // 2. Filter by name
  let visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  // 3. Filter by branch
  if (branch !== "All") {
    visibleStudents = visibleStudents.filter(
      (student) => student.branch === branch
    );
  }

  // 4. Sort by marks
  if (sortOrder === "high") {
    visibleStudents = [...visibleStudents].sort(
      (a, b) => b.marks - a.marks
    );
  } else if (sortOrder === "low") {
    visibleStudents = [...visibleStudents].sort(
      (a, b) => a.marks - b.marks
    );
  }

  return (
    <div>
      {/* Search input */}
      <input
        placeholder="Search by name"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {/* Branch dropdown */}
      <select
        value={branch}
        onChange={(event) => setBranch(event.target.value)}
      >
        <option value="All">All</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
        <option value="ME">ME</option>
      </select>

      {/* Sort dropdown */}
      <select
        value={sortOrder}
        onChange={(event) => setSortOrder(event.target.value)}
      >
        <option value="none">No sorting</option>
        <option value="high">Marks: high to low</option>
        <option value="low">Marks: low to high</option>
      </select>

      {/* Reset filters */}
      <button
        onClick={() => {
          setSearch("");
          setBranch("All");
          setSortOrder("none");
        }}
      >
        Reset filters
      </button>

      {/* Student count */}
      <p>
        Showing {visibleStudents.length} of {students.length} students
      </p>

      {/* Student list */}
      {visibleStudents.length === 0 ? (
        <p>No students match your filters</p>
      ) : (
        <ul>
          {visibleStudents.map((student) => (
            <li key={student.id}>
              {student.name} ({student.branch}) - {student.marks}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentDirectory;
