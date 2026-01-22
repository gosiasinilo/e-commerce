import { useEffect, useState } from 'react';
import { subscribeToproducts } from '../../services/product-services';
import ProductList from '../../components/ProductList/ProductList';

export default function HomePage() {
  const [products, setproducts] = useState([]);

  useEffect(() => {
    const unsub = subscribeToproducts(setproducts);
    return () => {
      console.log('No longer listening for product changes');
      unsub();
    };
  }, []);

  return (
    <main>
      <h1>All Products</h1>
      <ProductList products={products} />
    </main>
  );
}
