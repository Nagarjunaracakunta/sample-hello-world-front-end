import logo from './logo.svg';
import './App.css';

import React, { useState } from 'react';

function App() {
  const [data, setData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGetData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8080/getData');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const text = await response.text();
      setData(text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <button onClick={handleGetData} disabled={loading} style={{margin: '16px'}}>
          {loading ? 'Loading...' : 'Get Data from Backend'}
        </button>
        {error && <div style={{color: 'red'}}>Error: {error}</div>}
        {data && <div style={{marginTop: '12px'}}>Response: {data}</div>}
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
