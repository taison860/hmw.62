import { useState } from "react";

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [results, setResults] = useState(0);

  const handleDiv = () => {
    const num = num1 / num2;
    setResults(num);
  };

  const handleAdd = () => {
    const num = num1 + num2;
    setResults(num);
  };

  const handleSub = () => {
    const num = num1 - num2;
    setResults(num);
  };

  const handleMul = () => {
    const num = num1 * num2;
    setResults(num);
  };

  return (
    <>
      <input type="number" value={num1} onChange={(e) => setNum1(+e.target.value)} />
      <input type="number" value={num2} onChange={(e) => setNum2(+e.target.value)} />
      <button onClick={handleAdd}>+</button>
      <button onClick={handleSub}>-</button>
      <button onClick={handleMul}>*</button>
      <button onClick={handleDiv}>/</button>
      <h1>{results}</h1>
    </>
  );
}

export default App;
