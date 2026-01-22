import ProductCard from '../ProductCard/ProductCard';
import classes from './ProductList.module.scss';
export default function ProductList({ products }) {
  return (
    <>
      <h1 className={classes.h1}>ALL PRODUCTS</h1>
      <section className={classes.container}>
        {products.map((p) => (
          <ProductCard key={p.id} productData={p} />
        ))}
      </section>
    </>
  );
}
