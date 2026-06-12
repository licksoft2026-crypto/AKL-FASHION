import React from 'react';
import { products, categoryLabels } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onAddToCart: (product: Product, option: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onAddToCart,
}) => {
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      categoryLabels[product.category].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-16 sm:py-20 lg:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-amber-700 font-medium">
            Notre Sélection
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            La Collection
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Des pièces soigneusement sélectionnées pour allier élégance, confort et bien-être au quotidien.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {Object.entries(categoryLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                selectedCategory === key
                  ? 'bg-stone-900 text-white shadow-lg shadow-stone-900/25'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400 hover:text-stone-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-stone-400 text-lg">Aucun produit trouvé pour votre recherche.</p>
          </div>
        )}

        {/* Results Count */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-10">
            <p className="text-stone-400 text-sm">
              {filteredProducts.length} article{filteredProducts.length > 1 ? 's' : ''} affiché{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
