import { useEffect, useState } from 'react';
import { getAllproducts } from '../../services/product-services';
import ProductList from '../../components/ProductList/ProductList';
import Carousel from '../../components/Carousel/Carousel';
import classes from './HomePage.module.scss';
import { useFavourites } from '../../context/FauvoriteContext';

export default function HomePage() {
  const [products, setproducts] = useState([]);
  const [fetchStatus, setFetchStatus] = useState('PENDING');
  const [error, setError] = useState(null);
  const { favourites } = useFavourites();
  const featuredProducts = products.filter(product => product.featured);
  const favouriteProducts = products.filter(product => favourites.includes(product.id)
);

  
  useEffect(() => {
    setFetchStatus('LOADING');
    getAllproducts()
      .then((data) => {
        setFetchStatus('SUCCESS');
        setproducts(data);
      })
      .catch((e) => {
        setError(e);
        setFetchStatus('FAILURE');
      });
  }, []);

 
  return (
    <main>
      {fetchStatus === 'LOADING' && <p>Loading...</p>}
       {fetchStatus === 'FAILURE' && (
        <p style={{ color: 'red' }}>{error.message}</p>
      )}
      {fetchStatus === 'SUCCESS' && (
   <>
     
          <ProductList products={products}  />

       
          {featuredProducts.length > 0 && (
            <>
              <h1 className={classes.h1}>FEATURED PRODUCTS</h1>
              <Carousel items={featuredProducts} />
            </>
  )}
    
          {favouriteProducts.length > 0 && (
  <>
    <h1 className={classes.h1}>YOUR FAVOURITES</h1>
    <Carousel items={favouriteProducts} />
  </>
)}
        </>
      )}
    </main>
  );
}
