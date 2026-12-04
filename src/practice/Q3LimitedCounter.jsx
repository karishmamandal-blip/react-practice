// Q3. Counter with limits   [MEDIUM | APPLY]
// Topics: State, Event handlers, Conditions in JSX
//
// TASK:
// 1. Make a state variable called count that starts at 0.
// 2. Show a <p> with:   Count: <count>
// 3. Make 4 buttons in this order, with exactly these labels:
//      "-1"    : subtracts 1
//      "+1"    : adds 1
//      "+5"    : adds 5, but count must NEVER go above MAX
//                (example: if count is 8, clicking "+5" makes it 10, not 13)
//      "Reset" : sets count back to MIN
// 4. Use the constants MIN and MAX below. Do not type 0 or 10 anywhere else.
// 5. Disable the buttons when they cannot be used:
//      "-1" is disabled when count is MIN
//      "+1" and "+5" are disabled when count is MAX
//      "Reset" is disabled when count is already MIN
// 6. When count is MAX, show a <p> with:   Maximum reached
//
// HINT: <button disabled={someCondition}>  and  Math.min(a, b) gives the smaller number.
//
// EXPECTED BEHAVIOUR:
//   Start: Count: 0  ("-1" and "Reset" are disabled)
//   Click "+5", "+5": Count: 10, "Maximum reached" shows, "+1" and "+5" are disabled


import { useState } from "react";

const MIN = 0;
const MAX = 10;

function LimitedCounter() {
  const [count, setCount] = useState(MIN);

  // Click handler functions
  function decrease() {
    setCount(count - 1);
  }

  function increase() {
    setCount(count + 1);
  }

  function increaseByFive() {
    setCount(Math.min(count + 5, MAX));
  }

  function reset() {
    setCount(MIN);
  }

  return (
    <div>
      <p>Count: {count}</p>

      <button onClick={decrease} disabled={count === MIN}>
        -1
      </button>

      <button onClick={increase} disabled={count === MAX}>
        +1
      </button>

      <button onClick={increaseByFive} disabled={count === MAX}>
        +5
      </button>

      <button onClick={reset} disabled={count === MIN}>
        Reset
      </button>

      {count === MAX && <p>Maximum reached</p>}
    </div>
  );
}

export default LimitedCounter;

