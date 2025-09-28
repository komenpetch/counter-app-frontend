import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [counter, setCounter] = useState(0);

  // Get initial counter value
  useEffect(() => {
    fetchCounter();
  }, []);

  const fetchCounter = async () => {
    try {
      const response = await fetch('/api/counter');
      const data = await response.json();
      setCounter(data.value);
    } catch (error) {
      console.error('Error fetching counter:', error);
    }
  };

  const incrementCounter = async () => {
    try {
      const response = await fetch('/api/counter/increment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      setCounter(data.value);
    } catch (error) {
      console.error('Error incrementing counter:', error);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Counter App</h1>
        <div className="counter-display">
          <span className="counter-value">{counter}</span>
        </div>
        <button className="increment-button" onClick={incrementCounter}>
          Click Me!
        </button>
      </div>
    </div>
  );
}

export default App;
