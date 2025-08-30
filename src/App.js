import React, { useState } from 'react';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [num3, setNum3] = useState('');
  const [result, setResult] = useState('');

  // Function to find the greatest of three numbers
  const findGreatest = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    const n3 = parseFloat(num3);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      setResult('Please enter valid numbers.');
      return;
    }

    // Find the greatest number
    const greatest = Math.max(n1, n2, n3);
    setResult(`The greatest number is: ${greatest}`);
  };

  return (
    <div className="App">
      <h1>Find the Greatest of 3 Numbers</h1>
      
      <div>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
        />
        <input
          type="number"
          value={num3}
          onChange={(e) => setNum3(e.target.value)}
          placeholder="Enter third number"
        />
      </div>

      <button onClick={findGreatest}>Find Greatest</button>

      <p>{result}</p>
    </div>
  );
}

export default App;