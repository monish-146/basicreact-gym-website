import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Home from './fit/Home';
import Member from './fit/Member';
import Final from './fit/Final';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  useEffect(() => {
    document.title = `Members: ${count}`;
  }, [count]);

  return (
    <BrowserRouter>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-box">
          <div className="logo"></div>
          <span className="logo-text">Fitness Spark</span>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/member">Member</Link></li>
          <li><Link to="/final">Final</Link></li>
        </ul>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/member" element={<Member increment={increment} />} />
        <Route path="/final" element={<Final decrement={decrement} count={count} />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;