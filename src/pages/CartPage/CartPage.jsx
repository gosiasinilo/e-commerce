import { Link } from 'react-router';
import { useCart } from '../../context/CartContext';
import classes from './CartPage.module.scss';

export default function CartPage() {
  const { cart, removeFromCart,  updateQty, clearCart } = useCart();
 
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );


  if (cart.length === 0) {
    return (
      <main className={classes.container}>
        <h2 className={classes.h1}>Your cart is empty</h2>
        <Link to="/">Browse through our products</Link>
      </main>
    );
  }

  return (
    <main className={classes.container}>
      <h1 className={classes.h1}>Your Cart</h1>

      <div className={classes.cardGrid}>
        {cart.map((item) => (
          <div key={item.id} className={classes.card}>
              
          <Link to={`/${item.id}`} >
           <article
                    className={classes.card}
                    style={{ backgroundImage: `url(${item.imageUrl})` }}
                  />
          </Link>

            <div className={classes.info}>
              <h2 className={classes.h2}>{item.name}</h2>
              <p className={classes.p}>
                ${item.price} × {item.quantity} = ${item.price * item.quantity}
              </p>

              <div className={classes.actions}>
  <button
    onClick={() => updateQty(item.id, item.quantity - 1)}
    disabled={item.quantity <= 1}
  >
    −
  </button>

  <span>{item.quantity}</span>

  <button
    onClick={() => updateQty(item.id, item.quantity + 1)}
    disabled={item.quantity >= item.stock}
  >
    +
  </button>
</div>

              <button
                className={classes.button}
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={classes.summary}>
        <h1 className={classes.h1}>Total: ${totalPrice}</h1>
        <button onClick={clearCart} className={classes.checkout}>
          Proceed to checkout
        </button>
      </div>
    </main>
  );
}