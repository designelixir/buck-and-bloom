import Link from 'next/link';
import ProductCard from './ProductCard';
import { productsData } from '@/utils/productData';

export default function ProductGrid() {
  const visibleProducts = productsData.filter((product) => product.showProduct);

  if (visibleProducts.length === 0) {
    return <div className="flex-center-center flex-column red-text basic-padding-top-bottom">
      <div className="missing-cheese"></div>
      <h3 className="centered-text">No products for sale online at the moment. <br></br><Link href="/mailing-list">Join our mailing list for the latest updates</Link>, or <Link href="https://www.buenavistafarm.com/store.html" target="_blank">vist our farm store!</Link></h3>
      </div>;
  }

  return (
    <div className="flex-start-center flex-wrap">
      {visibleProducts.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          shopifyProductId={product.shopifyProductId}
          title={product.title}
          description1={product.description1}
          price={product.price}
          mainImage={product.mainImage}
        />
      ))}
    </div>
  );
}