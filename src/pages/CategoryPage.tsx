import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '@/components/product/ProductCard';
import { getProductsByCategory, categories, Product } from '@/data/products';

const CategoryPage = () => {
  const location = useLocation();
  const categorySlug = location.pathname.slice(1); // Remove leading slash
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const category = categories.find((c) => c.slug === categorySlug);

  useEffect(() => {
    if (categorySlug) {
      const categoryProducts = getProductsByCategory(categorySlug);
      setProducts(categoryProducts);
      setIsLoaded(false);
      setTimeout(() => setIsLoaded(true), 100);
    }
  }, [categorySlug]);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Category not found</p>
      </div>
    );
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-charcoal">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <p
            className={`font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Collection
          </p>
          <h1
            className={`font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            {category.name}
          </h1>
          <p
            className={`font-body text-lg text-muted-foreground font-light max-w-2xl mx-auto transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {category.description}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          {products.length === 0 ? (
            <p className="text-center text-muted-foreground">No products found in this category.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={`transition-all duration-700 ${
                    isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default CategoryPage;
