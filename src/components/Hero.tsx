import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 top-16 lg:top-20">
        <img
          src="/hero-bg.png"
          alt="Fashion hero"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-stone-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-stone-900/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 text-xs sm:text-sm tracking-[0.3em] uppercase">
            Nouvelle Collection 2026
          </span>
        </div>
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif text-white leading-tight mb-6"
        >
          Le style et le{' '}
          <span className="italic text-amber-300">bien-être</span>
          <br />
          à portée de main
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
          Découvrez notre sélection exclusive de vêtements, produits de bien-être
          et accessoires de mode pour sublimer votre quotidien.
        </p>
        <button
          onClick={scrollToProducts}
          className="group inline-flex items-center gap-3 bg-white text-stone-900 px-8 py-4 rounded-full text-sm sm:text-base font-semibold tracking-wide hover:bg-amber-50 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:scale-105"
        >
          Découvrir la collection
          <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
