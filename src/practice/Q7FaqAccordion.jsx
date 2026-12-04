// Q7. FAQ accordion (only one open at a time)   [MEDIUM | APPLY]
// Topics: Components, Props (including functions), State, Lists, Conditions
//
// TASK:
// 1. In FaqAccordion (the parent), make a state variable called openId
//    that starts as null (nothing open).
// 2. Complete FaqItem. It receives 3 props: faq, isOpen and onToggle.
//      a) Show a <button>. Its text is the question, then a space, then
//         "-" if the item is open, or "+" if it is closed.
//         Example:  What is JSX? +
//      b) Clicking the button calls props.onToggle()
//      c) Show the answer in a <p> ONLY when isOpen is true.
// 3. In the parent, write handleToggle(id):
//      if the clicked item is already open, close it (openId becomes null);
//      otherwise open the clicked item (openId becomes id).
// 4. Use map() to render one FaqItem per faq (key = faq.id). Pass:
//      faq={faq}   isOpen={...}   onToggle={() => handleToggle(faq.id)}
// 5. Above the list, add a "Close all" button that sets openId to null.
//    It is disabled when nothing is open.
//
// RULE: only the parent may use useState. Only ONE answer can be open at a time.
//
// EXPECTED BEHAVIOUR:
//   Click "What is JSX? +"   : its answer opens, sign becomes "-"
//   Click "What are props? +": JSX answer closes, props answer opens
//   Click "What are props? -": props answer closes, nothing is open


import { useState } from "react";

const faqs = [
  { id: 1, question: "What is JSX?", answer: "JSX lets us write HTML-like code inside JavaScript." },
  { id: 2, question: "What are props?", answer: "Props are inputs that a parent passes to a child component." },
  { id: 3, question: "What is state?", answer: "State is data that a component remembers and can change." },
  { id: 4, question: "Why do lists need keys?", answer: "Keys help React know which item changed, was added or was removed." },
];

function FaqItem(props) {
  return (
    <div>
      <button onClick={props.onToggle}>
        {props.faq.question} {props.isOpen ? "-" : "+"}
      </button>

      {props.isOpen && <p>{props.faq.answer}</p>}
    </div>
  );
}

function FaqAccordion() {
  const [openId, setOpenId] = useState(null);

  function handleToggle(id) {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  }

  return (
    <div>
      <button
        onClick={() => setOpenId(null)}
        disabled={openId === null}
      >
        Close all
      </button>

      {faqs.map((faq) => (
        <FaqItem
          key={faq.id}
          faq={faq}
          isOpen={openId === faq.id}
          onToggle={() => handleToggle(faq.id)}
        />
      ))}
    </div>
  );
}

export default FaqAccordion;
