import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Final.css';

function Final({ decrement, count }) {
  const inputRef = useRef();
  const navigate = useNavigate();

  const handleCancel = () => {
    decrement();
    navigate('/member');
  };

  const handleOk = () => {
    inputRef.current.focus();
    alert("Welcome! Members count: " + count);
  };

  return (
    <section className="final-page">

      <div className="final-box">
        <h1>Join Fitness Gym</h1>

        <input
          ref={inputRef}
          placeholder="Enter your name"
          className="input-box"
        />

        <div className="btn-group">
          <button className="btn ok-btn" onClick={handleOk}>OK</button>
          <button className="btn cancel-btn" onClick={handleCancel}>Cancel</button>
        </div>
      </div>

    </section>
  );
}

export default Final;