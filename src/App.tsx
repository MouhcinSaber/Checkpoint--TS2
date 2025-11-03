
import React, { useState, Component } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";



// Define the interface for the component's props (empty for now)
interface CounterProps {}

// Define the interface for the component's state
interface CounterState {
  count: number;
}

class Counter extends Component<CounterProps, CounterState> {
  // Initialize state
  state: CounterState = {
    count: 0,
  };

  // Method to increment the count
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="card">
        <button onClick={this.increment}>
          Class Counter is {this.state.count}
        </button>
      </div>
    );
  }
}

// ==============================
// 2️⃣ Define a functional component
// ==============================

function App() {
  // Declare a state variable using React Hooks
  const [count, setCount] = useState<number>(0);

  return (
    <>
      {/* Logos */}
      <div>
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      {/* Title */}
      <h1>Vite + React + TypeScript</h1>

      {/* Functional Counter */}
      <div className="card">
        <button onClick={() => setCount((prev) => prev + 1)}>
          Functional Counter is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>

      {/* Class Component Counter */}
      <Counter />

      {/* Footer */}
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}
export default App;
