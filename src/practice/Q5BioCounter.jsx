// Q5. Bio with a character limit   [MEDIUM | APPLY]
// Topics: State, Controlled input, Event handlers, Conditions in JSX
//
// TASK:
// 1. Make a state variable called bio that starts as "" (empty).
// 2. Make the <textarea> a CONTROLLED input:
//      value={bio}  and  onChange={handleChange}
// 3. Write handleChange(event). It must save the new text ONLY if its length
//    is less than or equal to MAX_LENGTH. If the text is longer, ignore it
//    (so the user simply cannot type more than 50 characters).
// 4. Below the textarea show a <p> with:   <bio.length> / 50
//    (use MAX_LENGTH, do not type 50)
// 5. Show ONE extra message in a <p>, using these rules in this order:
//      a) bio is empty                       : "Start typing your bio"
//      b) 10 or fewer characters are left    : "Only <left> characters left"
//         and give this <p> the className "warning"
//      c) otherwise                          : show nothing extra
// 6. Add a "Clear" button that empties the bio.
//    It must be disabled when bio is already empty.
//
// EXPECTED BEHAVIOUR:
//   Start: "0 / 50", "Start typing your bio", Clear is disabled
//   After typing 42 characters: "42 / 50", "Only 8 characters left"
//   At 50 characters: typing more does nothing


import { useState } from "react";

const MAX_LENGTH = 50;

function BioCounter() {
  // 1. Create bio state
  const [bio, setBio] = useState("");

  // 2. Handle textarea changes
  function handleChange(event) {
    const newBio = event.target.value;

    if (newBio.length <= MAX_LENGTH) {
      setBio(newBio);
    }
  }

  // 3. Calculate remaining characters
  const left = MAX_LENGTH - bio.length;

  return (
    <div>
      <textarea
        placeholder="Write something about yourself"
        value={bio}
        onChange={handleChange}
      />

      <p>{bio.length} / {MAX_LENGTH}</p>

      {/* 4. Conditional messages */}
      {bio.length === 0 ? (
        <p>Start typing your bio</p>
      ) : left <= 10 ? (
        <p className="warning">
          Only {left} characters left
        </p>
      ) : null}

      {/* 5. Clear button */}
      <button
        onClick={() => setBio("")}
        disabled={bio.length === 0}
      >
        Clear
      </button>
    </div>
  );
}

export default BioCounter;
