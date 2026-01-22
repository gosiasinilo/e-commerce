import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useCart } from '../../context/CartContext';
import { useFavourites } from '../../context/FauvoriteContext';
import { getproductById } from '../../services/product-services';
import classes from './ProductPage.module.scss';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleFavourite, isFavourite } = useFavourites();

  const [product, setProduct] = useState(null);
  const [fetchStatus, setFetchStatus] = useState('PENDING');
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setFetchStatus('LOADING');

    getproductById(id)
      .then((data) => {
        setProduct(data);
        setFetchStatus('SUCCESS');
      })
      .catch((err) => {
        setError(err);
        setFetchStatus('FAILURE');
      });
  }, [id]);

  if (fetchStatus === 'LOADING') return <p>Loading...</p>;
  if (fetchStatus === 'FAILURE')
    return <p style={{ color: 'red' }}>{error.message}</p>;
  if (!product) return null;

  const increaseQty = () => {
    if (quantity < product.quantity) {
      setQuantity((q) => q + 1);
    }
  };

  const decreaseQty = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    
  };

  const favourite = isFavourite(product.id);

  return (
    <main>
      <h1 className={classes.h1}>{product.name}</h1>

      <div className={classes.actions}>
        
      </div>

      <div className={classes.container}>
        
        <img
          className={classes.img}
          src={product.imageUrl}
          alt={product.name}
        />

        <div className={classes.details}>
          <h2 className={classes.h2}>Product details</h2>
          <p className={classes.p}>Variant: {product.variant}</p>
          <p className={classes.p}>Color: {product.color}</p>
          <p className={classes.p}>Size: {product.size}</p>
          <p className={classes.p}>Details: {product.details}</p>
          <h2 className={classes.h2}>Price: ${product.price}</h2>

          <p
            className={classes.p}
            onClick={() => toggleFavourite(product.id)}
          >
            {favourite ? 'Remove from favourites' : 'Add to favourites'}{' '}
            <i
              className={
                favourite
                  ? 'fa-solid fa-star'
                  : 'fa-regular fa-star'
              }
            ></i>
          </p>
        <Link to="/">Back</Link>
        </div>

      </div>


      <div className={classes.actions}>
        <div className={classes.quantity}>
          <button onClick={decreaseQty}>−</button>
          <span>{quantity}</span>
          <button
            onClick={increaseQty}
            disabled={quantity >= product.quantity}
          >
            +
          </button>
        </div>

        <button className={classes.cartBtn} onClick={handleAddToCart}>
          <i className="fa-solid fa-cart-shopping"></i>
        </button>

        {added && <p>Added to cart!</p>}
      </div>
    </main>
  );
}