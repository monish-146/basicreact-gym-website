import { Carousel } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Member.css';

import img1 from './images/img1.jpg';
import img2 from './images/img2.jpg';
import img3 from './images/img3.jpg';

function Member({ increment }) {
  const navigate = useNavigate();

  const handleJoin = () => {
    increment();
    navigate('/final');
  };

  return (
    <div>

      <Carousel>
        <Carousel.Item>
          <img className="slide-img" src={img1} alt="slide1" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="slide-img" src={img2} alt="slide2" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="slide-img" src={img3} alt="slide3" />
        </Carousel.Item>
      </Carousel>

      <div className="join-box">
        <button onClick={handleJoin}>Join Now</button>
      </div>

    </div>
  );
}

export default Member;