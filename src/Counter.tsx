import { useEffect, useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [direction, setDirection] = useState("down");

  function clampCount(n: number) {
    setDirection(0 == n ? "nowhere" : n > 0 ? "up" : "down");
    setCount(count => Math.min(Math.max(0, count + n)));
  }

  useEffect(() => {
    const interval = setInterval(
      clampCount,
      1000,
      direction === "up" ? +1 : -1,
    );

    return () => clearInterval(interval);
  }, [count, direction]);
  return (
    <div>
      <h1>count {direction}</h1>
      <div className="card">
        <p className="">{count}</p>
        <div className="container">
          <button onClick={() => setDirection("up")}>+</button>
          <button onClick={() => setDirection("down")}>-</button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
