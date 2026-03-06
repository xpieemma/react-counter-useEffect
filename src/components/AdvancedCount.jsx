import { useState, useEffect, useCallback, useRef } from "react";

function AdvancedCount() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("myCount");
    const val = Number(saved);
    return Number.isFinite(val) ? val : 0;
  });

  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([count]);
  const stepReference = useRef(step);

  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const addIncrement = useCallback(() => {
    const aValue = count + step;

    setIsSaving(true);
    setSaved(false);

    setCount(aValue);
    setHistory((prev) => [...prev, aValue]);

    // setCount(prev => {
    //     const aValue = prev + step;
    //     setHistory (el => [...el, aValue]);
    //     return aValue;
    // });
  }, [count, step]);

  const addDecrement = useCallback(() => {
    const aValue = count - step;
    setCount(aValue);
    setHistory((prev) => [...prev, aValue]);

    // setCount(prev => {
    //     const aValue = prev - step;
    //     setHistory (el => [...el, aValue]);
    //     return aValue;
    // });
  }, [count, step]);

  function reset() {
    setCount(0);
    setHistory([0]);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem("myCount", count);
      localStorage.setItem("myHistory", JSON.stringify(history));
      setIsSaving(false);
      setSaved(true);
    }, 890);
    return () => clearTimeout(timer);
  }, [count]);

  useEffect(() => {
    stepReference.current = step;
  }, [step]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowUp") {
        setCount((prev) => {
          const newValue = prev + stepReference.current;
          setHistory((prev) => [...prev, newValue]);
          return newValue;
        });
      }
      if (e.key === "ArrowDown") {
        setCount((prev) => {
          const newValue = prev - stepReference.current;
          setHistory((prev) => [...prev, newValue]);
          return newValue;
        });
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div style={{ border : ".5px solid #AAA", padding: "16px", borderRadius : "8px" }}>
      <h2>Counter</h2>
      <div style={{ fontSize: "2em", textAlign: "center", margin: "20px 0px" }}>
        Current Count: <strong>{count}</strong>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          alignItems: "center",
          margin: "20px 0px",
        }}
      >
        <button
          style={{ background: "none", border: "none", outline: "none", boxShadow: "none"
           }}
          onClick={addIncrement}
        >
          Increment
        </button>
        <button
          style={{background: "none", border: "none", outline: "none", boxShadow: "none" }}
          onClick={addDecrement}
        >
          Decrement
        </button>
        <button
          style={{ background: "rgb(244, 67, 54)", color: "white" }}
          onClick={reset}
        >
          Reset
        </button>
      </div>
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <label htmlFor="stepInput">Step Value :</label>
        <input
          id="stepInput"
          min="1"
          style={{ padding: "8px", width: "80px", border: "none" }}
          type="number"
          value={step}
          onChange={(e) => {
            setStep(Number(e.target.value));
          }}
        />
      </div>

      {isSaving && (
        <span style={{ color: "orange" }}> Saving to localStorage...</span>
      )}

      {saved && !isSaving && (
        <i>
          Changes saved.
        </i>
      )}
      <ul style={{ paddingLeft: 0, listStyleType: "none", textAlign: "left" }}>
        <span style={{ textAlign: "left" }}>Count History:</span>
        <hr style={{ color: "fadedgray", opacity: 0.2 }} width="100%" />
        {history.map((value, index) => (
          <li
            key={index}
            style={{
              borderBottom:
                index < history.length - 1 ? "1px dotted #ccc" : "none",
              padding: "4px 0",
            }}
          >
            {value}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: "0.9em", color: "#666", marginTop: "5px" }}>
        Use ArrowUp to increment and ArrowDown to decrement by {step}
      </p>
    </div>
  );
}

export default AdvancedCount;
