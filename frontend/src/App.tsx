import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="hello-world">
      <h1 style={{ color: 'white' }}>ISEgram FE</h1>
      <div className="card">
        <button
          style={{ backgroundColor: '#002244', color: 'white' }}
          onClick={() => setCount((count) => count + 1)}>
          👍🏻 Likes {count}
        </button>
      </div>
    </div>
  );
}

export default App;
