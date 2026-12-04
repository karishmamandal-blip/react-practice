// Q12. Quiz app   [HARD | APPLY]
// Topics: Several pieces of state working together, Event handlers,
//         Lists with map(), Conditions in JSX
//
// TASK:
// 1. Make 4 state variables:
//      currentIndex   : starts as 0      (which question is showing)
//      selectedOption : starts as null   (option the student clicked)
//      score          : starts as 0
//      isFinished     : starts as false
// 2. While the quiz is NOT finished, show:
//      a) a <p>:   Question <currentIndex + 1> of <total questions>
//      b) an <h3> with the question text
//      c) one <button> per option (use map(), key = the option text).
//         Clicking an option saves it in selectedOption.
//         The selected option's button gets className "selected", others get "".
//         The student may change the selection before moving on.
//      d) a "Next" button. On the LAST question its text must be "Finish".
//         It is disabled while selectedOption is null.
// 3. When Next / Finish is clicked:
//      a) if selectedOption equals the question's answer, add 1 to score
//      b) if it was the last question, set isFinished to true
//      c) otherwise go to the next question and set selectedOption back to null
// 4. When the quiz IS finished, show ONLY:
//      a) an <h3>:   You scored <score> out of <total>
//      b) a <p> with a message:
//           full marks   : "Perfect score!"
//           0            : "Keep practising!"
//           anything else: "Good effort!"
//      c) a "Restart" button that puts all 4 states back to their start values.
//
// THINK: inside handleNext, score still holds the OLD value even after you call
//        setScore(score + 1). So pick the result message while rendering the
//        result screen, not inside handleNext.
//
// EXPECTED BEHAVIOUR:
//   Answer all 3 correctly        : "You scored 3 out of 3", "Perfect score!"
//   Answer only the 1st correctly : "You scored 1 out of 3", "Good effort!"


import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "Which hook is used to add state to a component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },
  {
    id: 2,
    question: "Which attribute should every item in a list have?",
    options: ["id", "name", "key", "index"],
    answer: "key",
  },
  {
    id: 3,
    question: "How do you pass data from a parent to a child component?",
    options: ["state", "props", "events", "classes"],
    answer: "props",
  },
];

function QuizApp() {
  // 1. Four state variables
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // 2. Handle Next / Finish
  function handleNext() {
    if (selectedOption === questions[currentIndex].answer) {
      setScore(score + 1);
    }

    if (currentIndex === questions.length - 1) {
      setIsFinished(true);
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
    }
  }

  // 3. Restart quiz
  function handleRestart() {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  }

  return (
    <div>
      {!isFinished ? (
        <>
          {/* Question number */}
          <p>
            Question {currentIndex + 1} of {questions.length}
          </p>

          {/* Question */}
          <h3>{questions[currentIndex].question}</h3>

          {/* Options */}
          {questions[currentIndex].options.map((option) => (
            <button
              key={option}
              className={selectedOption === option ? "selected" : ""}
              onClick={() => setSelectedOption(option)}
            >
              {option}
            </button>
          ))}

          {/* Next / Finish */}
          <button
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            {currentIndex === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </>
      ) : (
        <>
          {/* Result screen */}
          <h3>
            You scored {score} out of {questions.length}
          </h3>

          <p>
            {score === questions.length
              ? "Perfect score!"
              : score === 0
              ? "Keep practising!"
              : "Good effort!"}
          </p>

          <button onClick={handleRestart}>
            Restart
          </button>
        </>
      )}
    </div>
  );
}

export default QuizApp;

