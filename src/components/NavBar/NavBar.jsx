import { NavLink } from 'react-router';
import classes from './NavBar.module.scss';
import { useState } from 'react';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className={classes.nav}>
        <button
          className={classes.hamburger}
          onClick={toggleMenu}
        >
          ☰
        </button>

        <h1 className={classes.logo}>MYSHOP</h1>

        <NavLink to="/cart" className={classes.cart}>
          <i className="fa-solid fa-cart-shopping"></i>
        </NavLink>
      </nav>

      {isOpen && (
        <nav className={`${classes.drawer} ${classes.open}`}>
          <NavLink to="/" onClick={closeMenu}>HOME</NavLink>
          <NavLink to="/cart" onClick={closeMenu}>CART</NavLink>
        </nav>
      )}
    </>
  );
}