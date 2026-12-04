// Q8. To-do app   [HARD | APPLY]
// Topics: State (arrays of objects), Controlled input, Form events,
//         Lists with keys, Conditions in JSX
//
// TASK:
// 1. Make 4 state variables:
//      tasks  : starts as []      (each task looks like { id, title, done })
//      text   : starts as ""      (what is typed in the input)
//      error  : starts as ""      (error message)
//      nextId : starts as 1       (id for the next new task)
// 2. The <input> is controlled by text.
// 3. Write handleSubmit(event) for the <form>:
//      a) Stop the page from reloading: event.preventDefault()
//      b) Remove spaces from both ends with text.trim()
//      c) If the trimmed text is empty, set error to "Task cannot be empty"
//         and do NOT add anything.
//      d) Otherwise add { id: nextId, title: <trimmed text>, done: false }
//         to the END of tasks, increase nextId by 1,
//         clear the input and clear the error.
// 4. If error is not empty, show it in a <p className="error"> below the form.
// 5. Show each task in an <li> (key = task.id) containing:
//      a) a checkbox: checked={task.done}, onChange calls toggleTask(task.id)
//      b) a <span> with the title. When done, give it
//         style={{ textDecoration: "line-through" }}
//      c) a "Delete" button that calls deleteTask(task.id)
// 6. If there are no tasks, show a <p> with:   No tasks yet
// 7. At the bottom show a <p> with how many tasks are NOT done:
//      "1 task left"  (singular)   or   "3 tasks left"  (plural, also for 0)
// 8. Add a "Clear completed" button that removes every done task.
//    It is disabled when no task is done.
//
// RULE: do NOT use push(), splice() or change a task object directly.
//       Always create a NEW array with [...], map() or filter().
//
// EXPECTED BEHAVIOUR:
//   Submit "   " (only spaces) : "Task cannot be empty"
//   Add "Buy milk", "Study React": "2 tasks left"
//   Tick "Buy milk"            : it gets a line through it, "1 task left"
//   Click "Clear completed"    : "Buy milk" disappears


import { useState } from "react";

function TodoApp() {
  // 1. Four state variables
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [nextId, setNextId] = useState(1);

  // 2. Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (trimmedText === "") {
      setError("Task cannot be empty");
      return;
    }

    setTasks([
      ...tasks,
      {
        id: nextId,
        title: trimmedText,
        done: false
      }
    ]);

    setNextId(nextId + 1);
    setText("");
    setError("");
  }

  // 3. Toggle task completion
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  // 4. Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // 5. Clear completed tasks
  function clearCompleted() {
    setTasks(tasks.filter((task) => !task.done));
  }

  // 6. Count unfinished tasks
  const tasksLeft = tasks.filter((task) => !task.done).length;

  // 7. Check if any task is completed
  const hasCompleted = tasks.some((task) => task.done);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Add a task"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      {/* Error message */}
      {error !== "" && (
        <p className="error">{error}</p>
      )}

      {/* Show tasks or empty message */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />

              <span
                style={{
                  textDecoration: task.done
                    ? "line-through"
                    : "none"
                }}
              >
                {task.title}
              </span>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Tasks left */}
      <p>
        {tasksLeft} {tasksLeft === 1 ? "task" : "tasks"} left
      </p>

      {/* Clear completed */}
      <button
        onClick={clearCompleted}
        disabled={!hasCompleted}
      >
        Clear completed
      </button>
    </div>
  );
}

export default TodoApp;
