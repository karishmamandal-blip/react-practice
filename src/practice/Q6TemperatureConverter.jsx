// Q6. Temperature converter (lifting state up)   [MEDIUM | APPLY]
// Topics: Components, Props (including functions as props), State, Controlled input
//
// In this question THREE components share ONE piece of state.
// The state lives in the parent. The children only get props.
//
// TASK:
// 1. In TemperatureConverter (the parent), make a state variable called celsius
//    that starts as "" (empty string).
// 2. Complete CelsiusInput. It receives 2 props: value and onCelsiusChange.
//      a) Show a <label> with text "Celsius:" and an <input type="number">.
//      b) The input is controlled: value={props.value}
//      c) When the user types, call props.onCelsiusChange(event.target.value)
// 3. Complete FahrenheitDisplay. It receives 1 prop: celsius.
//      a) If celsius is "", show a <p>:   Enter a temperature
//      b) Otherwise calculate  fahrenheit = Number(celsius) * 9 / 5 + 32
//         and show a <p>:   <celsius>°C is <fahrenheit>°F
// 4. Complete WaterStatus. It receives 1 prop: celsius.
//      a) If celsius is "", show nothing (return null).
//      b) 100 or more : "Water would boil"
//         0 or less   : "Water would freeze"
//         otherwise   : "Water is liquid"
// 5. In the parent, render all three children and pass the correct props.
//
// RULE: CelsiusInput, FahrenheitDisplay and WaterStatus must NOT use useState.
//
// EXPECTED BEHAVIOUR:
//   Empty input : "Enter a temperature"
//   Type 100    : "100°C is 212°F" and "Water would boil"
//   Type -5     : "-5°C is 23°F" and "Water would freeze"


import { useState } from "react";

function CelsiusInput(props) {
  return (
    <div>
      <label>Celsius:</label>
      <input
        type="number"
        value={props.value}
        onChange={(event) =>
          props.onCelsiusChange(event.target.value)
        }
      />
    </div>
  );
}

function FahrenheitDisplay(props) {
  if (props.celsius === "") {
    return <p>Enter a temperature</p>;
  }

  const fahrenheit = Number(props.celsius) * 9 / 5 + 32;

  return (
    <p>
      {props.celsius}°C is {fahrenheit}°F
    </p>
  );
}

function WaterStatus(props) {
  if (props.celsius === "") {
    return null;
  }

  const temperature = Number(props.celsius);

  if (temperature >= 100) {
    return <p>Water would boil</p>;
  } else if (temperature <= 0) {
    return <p>Water would freeze</p>;
  } else {
    return <p>Water is liquid</p>;
  }
}

function TemperatureConverter() {
  // State lives in the parent
  const [celsius, setCelsius] = useState("");

  return (
    <div>
      <CelsiusInput
        value={celsius}
        onCelsiusChange={setCelsius}
      />

      <FahrenheitDisplay celsius={celsius} />

      <WaterStatus celsius={celsius} />
    </div>
  );
}

export default TemperatureConverter;
