import React, { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, option: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [selectedOption, setSelectedOption] = useState(product.options[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const categoryColors: Record<string, string> = {
    vetements: 'bg-stone-900 text-white',
    'bien-etre': 'bg-emerald-700 text-white',
    accessoires: 'bg-amber-700 text-white',
  };

  const categoryLabels: Record<string, string> = {
    vetements: 'Vêtements',
    'bien-etre': 'Bien-être',
    accessoires: 'Accessoires',
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedOption);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-100 transition-all duration-500 flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase ${categoryColors[product.category]}`}>
            {categoryLabels[product.category]}
          </span>
        </div>

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-all"
          title={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-stone-400'}`}
          />
        </button>

        {/* Quick Add Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center gap-2">
            <select
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 bg-white/95 backdrop-blur-sm text-stone-900 text-xs font-medium py-2 px-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-amber-700/30 cursor-pointer"
              title={`Sélectionner ${product.optionLabel}`}
            >
              {product.options.map((opt) => (
                <option key={opt} value={opt}>
                  {product.optionLabel}: {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-stone-900 mb-1 font-serif">
          {product.name}
        </h3>
        <p className="text-xs text-stone-500 mb-3 flex-1">
          {product.description}
        </p>

        {/* Mobile Option Select */}
        <div className="sm:hidden mb-3">
          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="w-full bg-stone-50 text-stone-700 text-xs font-medium py-2 px-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
            title={`Sélectionner ${product.optionLabel}`}
          >
            {product.options.map((opt) => (
              <option key={opt} value={opt}>
                {product.optionLabel}: {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-stone-900">
            {product.price}€
          </span>
          <button
            onClick={handleAddToCart}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
              addedToCart
                ? 'bg-emerald-600 text-white scale-95'
                : 'bg-stone-900 text-white hover:bg-amber-700 hover:scale-105'
            }`}
            title="Ajouter au panier"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {addedToCart ? 'Ajouté !' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  );
};
