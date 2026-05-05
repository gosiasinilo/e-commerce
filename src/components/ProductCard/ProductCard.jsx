import classes from './ProductCard.module.scss';
import { Link } from 'react-router';
import { useFavourites } from '../../context/FauvoriteContext';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ productData }) {
  const { addToCart } = useCart();
  const { toggleFavourite, isFavourite } = useFavourites();

  const favourite = isFavourite(productData.id);

  const handleAddToCart = () => {
    addToCart(productData, 1); 
  };
  
  return (
    <div className={classes.container}>
      <Link to={productData.id} >
        <article
          className={classes.card}
          style={{ backgroundImage: `url(${productData.imageUrl})` }}
        />
      </Link>

      <div className={classes.info}>
        <h3 className={classes.h3}>{productData.name}</h3>

        <p
          className={classes.p}
          onClick={() => toggleFavourite(productData.id)}
        >
          {favourite ? 'Remove from favourites' : 'Add to favourites'}{' '}
          <i
            className={
              favourite ? 'fa-solid fa-star' : 'fa-regular fa-star'
            }
          />
        </p>
      </div>

   
      <div className={classes.actions}>
        <button className={classes.button} onClick={handleAddToCart}>
          <i className="fa-solid fa-cart-shopping" /> Add to cart
        </button>

        <button className={classes.button}>
        <Link to={productData.id}>See More</Link>
      </button>
      </div>
    </div>
  );
}