import "./index.css";
import React, { useState } from "react";

function App() {
  const arr = [
    "1", "2", "3", "4", "5", "6", "7", "8",
    "9", "0", "+", "-", "=", ".", "*", "/", "(", ")", "%", "c"
  ];

  const [value, setvalue] = useState("");

  const handleClick = (e) => {
    const id = e.target.id;

    if (id === "c") {
      setvalue("");
    } else if (id === "=") {
      handleSubmit(); // Evaluate expression
    } else {
      setvalue((prev) => prev + id);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault(); // optional chaining allows both form submit and "=" click
    try {
      // Evaluate expression
      const ans = eval(value);
      setvalue(ans.toString());
    } catch (error) {
      alert("Invalid Input");
    }
  };

  return (
    <div>
      <div className="calculator">
        <h1>Calculator</h1>
        <form onSubmit={handleSubmit}>
          <input
            value={value}
            type="text"
            readOnly
          />
        </form>
        <div className="container" onClick={handleClick}>
          {arr.map((item, index) => (
            <button id={item} key={index} className="cell">
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
