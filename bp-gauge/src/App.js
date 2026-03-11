import React, { useState } from "react";
import "./App.css";

function App() {

  const [weight, setWeight] = useState("");
  const [bp, setBp] = useState("");
  const [status, setStatus] = useState("");
  const [position, setPosition] = useState("0%");

  const checkBP = () => {

    if (weight < 50) {
      setBp("100/65 mmHg");
      setStatus("Low");
      setPosition("0%");
    }

    else if (weight >= 50 && weight <= 79) {
      setBp("120/80 mmHg");
      setStatus("Normal");
      setPosition("33%");
    }

    else if (weight >= 80 && weight <= 99) {
      setBp("135/88 mmHg");
      setStatus("Elevated");
      setPosition("66%");
    }

    else if (weight >= 100) {
      setBp("150/95 mmHg");
      setStatus("High");
      setPosition("100%");
    }

  };

  return (
    <div className="container">

      <h1>Blood Pressure Gauge</h1>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <button onClick={checkBP}>Check BP</button>

      <h2>{bp}</h2>
      <p>Status: {status}</p>

      <div className="gauge">

        <div className="marker" style={{ left: position }}></div>

        <div className="segment low">Low</div>
        <div className="segment normal">Normal</div>
        <div className="segment elevated">Elevated</div>
        <div className="segment high">High</div>

      </div>

    </div>
  );
}

export default App;