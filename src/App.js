import { useState } from "react";
import "./index.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Counter App</h1>

      {/* Counter */}
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* Input */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <p>Live Message: {message}</p>
      </div>

      {/* Conditional Rendering */}
      {count >= 5 && <h2 style={{ color: "green" }}>Goal Reached!</h2>}
    </div>
  );
}