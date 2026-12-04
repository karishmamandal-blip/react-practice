// Q13. Debug the score board   [HARD | ANALYZE]
// Topics: State updates, Updater functions, Event handlers, Lists with keys
//
// The ScoreBoard below RUNS, but it has 6 bugs.
// Run it, click every button, and compare what you see with the EXPECTED BEHAVIOUR.
//
// TASK:
// 1. Find and fix all 6 bugs. Keep the same variable and function names.
// 2. Above each line you fix, write a comment:
//      // FIX <n>: <what was wrong and why>
//
// EXPECTED BEHAVIOUR:
//   a) "+5" adds 5 to the score and adds an entry "+5" to the history list.
//   b) "Bonus +3" adds 3 to the score. It must keep using addOnePoint()
//      three times (do not change it to a single setScore(score + 3)).
//      It adds ONE entry "+3 (bonus)" to the history.
//   c) The history list updates on screen immediately after every click.
//   d) "Reset" sets the score to 0 AND empties the history.
//   e) "High score!" shows when score is 20 or more.
//   f) There are no warnings in the browser console.
//
// HINTS:
//   * What does onClick pass to the function you give it?
//   * What does score hold when setScore is called 3 times in one click?
//   * Does React re-render if you give it the SAME array back?
//   * The history can contain the same text twice ("+5", "+5"). What can be the key?


import { useState } from "react";

function ScoreBoardDebug() {
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  function addPoints(points) {
    // FIX 1: Use updater function to safely update score.
    setScore((prevScore) => prevScore + points);

    // FIX 2: Do not mutate the original history array.
    // Create a new array so React detects the state change.
    setHistory((prevHistory) => [...prevHistory, "+" + points]);
  }

  function addOnePoint() {
    // FIX 3: Use updater function because addOnePoint()
    // is called three times in the same event.
    setScore((prevScore) => prevScore + 1);
  }

  function addBonus() {
    addOnePoint();
    addOnePoint();
    addOnePoint();

    // FIX 4: Use updater function to add bonus history safely.
    setHistory((prevHistory) => [...prevHistory, "+3 (bonus)"]);
  }

  function reset() {
    setScore(0);

    // FIX 5: Reset must also clear the history.
    setHistory([]);
  }

  return (
    <div>
      <h3>Score: {score}</h3>

      {/* FIX 6: Pass 5 instead of the click event.
          Also use a unique key for each history entry below. */}
      <button onClick={() => addPoints(5)}>+5</button>

      <button onClick={addBonus}>Bonus +3</button>
      <button onClick={reset}>Reset</button>

      {score >= 20 && <p>High score!</p>}

      <ul>
        {history.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}

export default ScoreBoardDebug;
