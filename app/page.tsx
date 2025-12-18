'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import ProductCard from '@/components/ProductCard';
import { useRouter } from 'next/navigation';
import { products, categories } from '@/data/mock-data';
import Link from 'next/link';
import { ArrowRight, TrendingUp, ShieldCheck, Truck } from 'lucide-react';

export default function HomePage() {
  const { language } = useLanguage();
  const router = useRouter();

  const featuredProducts = products.slice(0, 8);
  const categoriesSlice = categories.slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero Banner - Elegant & Centered */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 to-primary/80"></div>

        <div className="relative container-custom py-16 md:py-20 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-sm">
            {language === 'hindi' ? 'सीधे खेत से अपनी रसोई तक' : 'Fresh from Farm to Fork'}
          </h1>
          <p className="text-base md:text-lg mb-8 text-secondary/90 max-w-2xl mx-auto font-light leading-relaxed">
            {language === 'hindi'
              ? 'बिचौलियों को हटाएं। देश भर के किसानों से सीधे सर्वोत्तम गुणवत्ता वाले उत्पाद खरीदें।'
              : 'Eliminate the middlemen. Buy best quality products directly from farmers across the country.'}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/products"
              className="bg-secondary text-primary-dark px-6 py-3 rounded-full font-bold hover:bg-white hover:scale-105 transition-all shadow-lg shadow-primary-dark/20 inline-flex items-center gap-2 text-sm"
            >
              {language === 'hindi' ? 'खरीदना शुरू करें' : 'Start Shopping'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/upload"
              className="backdrop-blur-md bg-white/10 border border-white/30 text-white px-6 py-3 rounded-full font-bold hover:bg-white/20 transition-all text-sm"
            >
              {language === 'hindi' ? 'उत्पाद बेचें' : 'Sell Products'}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-custom py-8 space-y-12">
        {/* Categories - Compact Horizontal Scroll */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full"></span>
              {language === 'hindi' ? 'श्रेणियां' : 'Browse Categories'}
            </h2>
            <Link href="/products" className="text-primary hover:text-primary-dark text-xs font-semibold uppercase tracking-wide flex items-center gap-1">
              {language === 'hindi' ? 'सभी देखें' : 'View All'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
            {categoriesSlice.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="flex flex-col items-center gap-3 group min-w-[100px]"
              >
                <div className="w-20 h-20 bg-white rounded-full border border-gray-100 shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-110 group-hover:border-primary group-hover:shadow-md transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-gray-600 group-hover:text-primary transition-colors text-center">
                  {language === 'hindi' ? cat.nameHi : cat.name}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full"></span>
                {language === 'hindi' ? 'ताज़ा और लोकप्रिय' : 'Fresh & Popular'}
              </h2>
            </div>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Trust Indicators - Clean Row */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-50 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {language === 'hindi' ? '100% सुरक्षित' : '100% Secure'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'hindi' ? 'सुरक्षित भुगतान और सत्यापित विक्रेता' : 'Safe payments & verified sellers'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-50 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {language === 'hindi' ? 'उचित मूल्य' : 'Fair Prices'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'hindi' ? 'सीधे किसानों से सर्वोत्तम दाम' : 'Best prices directly from farmers'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-50 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {language === 'hindi' ? 'विश्वसनीय शिपिंग' : 'Reliable Shipping'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'hindi' ? 'समय पर डिलीवरी की गारंटी' : 'On-time delivery guarantee'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
