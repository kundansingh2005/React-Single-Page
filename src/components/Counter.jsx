import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">React Counter</h2>

        <div className="counter-card">
          <h1>{count}</h1>

          <div className="counter-buttons">
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;