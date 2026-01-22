import { useState } from 'react';
import { Link } from 'react-router';
import classes from './Carousel.module.scss';

export default function Carousel({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex(i =>
      i === 0 ? items.length - 1 : i - 1
    );
  };

  const next = () => {
    setCurrentIndex(i =>
      i === items.length - 1 ? 0 : i + 1
    );
  };

  if (!items || items.length === 0) return null;

  return (
    <div className={classes.carousel}>
      <button
        className={classes.arrowLeft}
        onClick={prev}
      >
        ‹
      </button>

      <div className={classes.slide}>
        <Link to={items[currentIndex].id} className={classes.imageLink}>
     <img
          className={classes.slide__img}
          src={items[currentIndex].imageUrl}
          alt={items[currentIndex].name}
        /> </Link>

        <h3 className={classes.slide__h3}>
          {items[currentIndex].name}
        </h3>
      </div>

      <button
        className={classes.arrowRight}
        onClick={next}
      >
        ›
      </button>
    </div>
  );
}