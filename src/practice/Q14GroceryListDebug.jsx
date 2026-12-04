// Q14. Debug the grocery list   [HARD | ANALYZE]
// Topics: Controlled input, Form events, State (arrays of objects), Lists with keys
//
// The GroceryList below has 8 bugs. Some of them only show up after a few
// clicks, so test carefully (try adding, ticking and removing in different orders).
//
// TASK:
// 1. Find and fix all 8 bugs. Keep the same variable and function names
//    (you may add ONE new state variable if a fix needs it).
// 2. Above each line you fix, write a comment:
//      // FIX <n>: <what was wrong and why>
//
// EXPECTED BEHAVIOUR:
//   a) You can type in the input.
//   b) Clicking "Add" (or pressing Enter) adds the item WITHOUT reloading the page,
//      and the input becomes empty again.
//   c) Empty text or text with only spaces is NOT added. Spaces at both ends
//      are removed ("  milk  " is saved as "milk").
//   d) Every item gets a unique id, even after items are removed.
//      Test: add A, B, C. Remove A. Add D. Now tick D: ONLY D must be ticked.
//   e) Clicking an item's name toggles bought (line through it).
//   f) "Remove" removes ONLY that item and does nothing else
//      (it must not add the text in the input again).
//   g) The bottom line shows how many items are NOT bought yet:
//        "2 items left to buy"
//
// HINT: What is the default type of a <button> that is inside a <form>?
import { useState } from "react";

function GroceryListDebug() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  // FIX 1: Use a separate ID counter so IDs remain unique
  // even after an item is removed.
  const [nextId, setNextId] = useState(1);

  function handleAdd(event) {
    // FIX 2: Prevent form submission from reloading the page.
    event.preventDefault();

    // FIX 3: Trim spaces before checking or saving the item.
    const trimmedItem = item.trim();

    // FIX 4: Do not add empty or whitespace-only text.
    if (trimmedItem === "") {
      return;
    }

    setItems([
      ...items,
      { id: nextId, name: trimmedItem, bought: false },
    ]);

    // FIX 5: Increment ID independently of the array length.
    setNextId(nextId + 1);

    // FIX 6: Clear the input after successfully adding an item.
    setItem("");
  }

  function toggleBought(id) {
    setItems(
      items.map((it) =>
        it.id === id ? { ...it, bought: !it.bought } : it
      )
    );
  }

  function removeItem(id) {
    // FIX 7: Use !== to remove only the selected item.
    setItems(items.filter((it) => it.id !== id));
  }

  // FIX 8: Count only items that have not been bought.
  const itemsLeft = items.filter((it) => !it.bought).length;

  return (
    <form onSubmit={handleAdd}>
      <input
        value={item}
        onChange={(event) => setItem(event.target.value)}
        placeholder="Add an item"
      />

      <button type="submit">Add</button>

      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <span
              onClick={() => toggleBought(it.id)}
              style={
                it.bought ? { textDecoration: "line-through" } : {}
              }
            >
              {it.name}
            </span>

            <button
              type="button"
              onClick={() => removeItem(it.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p>{itemsLeft} items left to buy</p>
    </form>
  );
}

export default GroceryListDebug;