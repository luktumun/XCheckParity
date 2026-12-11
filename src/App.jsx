import React, { useState } from 'react';

function App() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');

  function checkNumber(event) {
    event.preventDefault();

    const trimmedNumber = number.trim();
    const parsedNumber = Number(trimmedNumber);

    if (!trimmedNumber || !Number.isFinite(parsedNumber)) {
      setResult('Not a valid number!');
      return;
    }

    setResult(
      parsedNumber % 2 === 0
        ? `The number ${number} is even!`
        : `Oops, ${number} is odd!`,
    );
  }

  return (
    <main className="page">
      <section className="checker" aria-labelledby="page-title">
        <div className="eyebrow">QUICK NUMBER CHECK</div>
        <h1 id="page-title">Even or odd?</h1>
        <p className="description">Enter a number and let’s find out.</p>

        <form className="number-form" onSubmit={checkNumber}>
          <label htmlFor="number">Your number</label>
          <div className="controls">
            <input
              id="number"
              name="number"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="e.g. 42"
              value={number}
              onChange={(event) => setNumber(event.target.value)}
            />
            <button type="submit">Check</button>
          </div>
        </form>

        {result && (
          <p className="result" role="status" aria-live="polite">
            {result}
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
