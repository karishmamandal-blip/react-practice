// Q4. Tabs   [MEDIUM | APPLY]
// Topics: State, Event handlers, Lists with map(), Conditions in JSX
//
// TASK:
// 1. Make a state variable called activeTab that starts as "home".
// 2. Use map() on the tabs array to create one <button> per tab.
//      a) The button text is tab.label. Use tab.id as the key.
//      b) The button of the active tab gets className "tab active".
//         All other buttons get className "tab".
//      c) Clicking a button makes that tab active (save tab.id in activeTab).
// 3. Below the buttons show the active tab only:
//      an <h3> with its label, then a <p> with its content.
//    Use find() to get the active tab object from the tabs array.
//    Do NOT write three separate if statements, one per tab.
//
// TEST: add a 4th tab { id: "help", label: "Help", content: "Write to us anytime." }
//       It must work without changing any other code.
//
// EXPECTED BEHAVIOUR:
//   Start: "Home" button is active, shows "Home" and "Welcome to the home page."
//   Click "Settings": "Settings" button is active, shows "Settings" and its content.


import { useState } from "react";

const tabs = [
  { id: "home", label: "Home", content: "Welcome to the home page." },
  { id: "profile", label: "Profile", content: "This is your profile." },
  { id: "settings", label: "Settings", content: "Change your settings here." },
];

function Tabs() {
  // 1. Create state
  const [activeTab, setActiveTab] = useState("home");

  // 2. Find the active tab
  const currentTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <div>
      <div>
        {/* 3. Create buttons using map() */}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. Show active tab content */}
      <h3>{currentTab.label}</h3>
      <p>{currentTab.content}</p>
    </div>
  );
}

export default Tabs;
