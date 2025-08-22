import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState(""); //create a state variable to hold the input value.

  // Handle button clicks
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // Clear input
  const handleClear = () => {
    setInput("");
  };

  // Delete last character
  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // Calculate result
  const handleCalculate = () => {
    try {
      setInput(eval(input).toString()); // eval for simplicity
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>

      {/* Display */}
      <input type="text" value={input} readOnly className="display" />

      {/* Buttons */}
      <div className="buttons">
        <button onClick={handleClear} className="operator">
          C
        </button>
        <button onClick={handleBackspace} className="operator">
          ⌫
        </button>
        <button onClick={() => handleClick("%")} className="operator">
          %
        </button>
        <button onClick={() => handleClick("/")} className="operator">
          /
        </button>

        {[7, 8, 9].map((num) => (
          <button key={num} onClick={() => handleClick(num)}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("*")} className="operator">
          ×
        </button>

        {[4, 5, 6].map((num) => (
          <button key={num} onClick={() => handleClick(num)}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("-")} className="operator">
          -
        </button>

        {[1, 2, 3].map((num) => (
          <button key={num} onClick={() => handleClick(num)}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("+")} className="operator">
          +
        </button>

        <button onClick={() => handleClick("0")} className="zero">
          0
        </button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={handleCalculate} className="equals">
          =
        </button>
      </div>
    </div>
  );
}

export default App;
