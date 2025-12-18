'use client';

import { useParams } from 'next/navigation';
import { products, categories } from '@/data/mock-data';
import { useLanguage } from '@/contexts/LanguageContext';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { ArrowLeft, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function CategoryPage() {
    const params = useParams();
    const { language, t } = useLanguage();
    const categoryId = params.slug as string;

    const category = categories.find((c) => c.id === categoryId);
    const categoryProducts = products.filter((p) => p.categoryId === categoryId);

    if (!category) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-4">😕</div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        {language === 'hindi' ? 'श्रेणी नहीं मिली' : 'Category Not Found'}
                    </h1>
                    <p className="text-gray-500 mb-8">
                        {language === 'hindi'
                            ? 'हमें वह श्रेणी नहीं मिली जिसकी आप तलाश कर रहे हैं।'
                            : "We couldn't find the category you're looking for."}
                    </p>
                    <Link href="/" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary-dark transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        {language === 'hindi' ? 'होम पर जाएं' : 'Go Home'}
                    </Link>
                </div>
            </div>
        );
    }

    const categoryName = language === 'hindi' ? category.nameHi : category.name;

    return (
        <div className="min-h-screen bg-gray-50/50 pb-20">
            {/* Header / Hero */}
            <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm backdrop-blur-md bg-white/90">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <h1 className="text-xl font-bold text-gray-900">{categoryName}</h1>
                    </div>
                </div>
            </div>

            {/* Category Banner */}
            <div className="bg-gradient-to-b from-primary/5 to-transparent">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden shadow-lg border-4 border-white flex-shrink-0">
                            <img src={category.image} alt={categoryName} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
                                {categoryName}
                            </h2>
                            <p className="text-gray-500 text-lg">
                                {categoryProducts.length} {language === 'hindi' ? 'उत्पाद उपलब्ध' : 'products available'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="container mx-auto px-4 -mt-4">
                {/* Filters Bar (Visual Only) */}
                <div className="flex items-center justify-between mb-6 overflow-x-auto pb-2 scrollbar-hide">
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                            <SlidersHorizontal className="w-4 h-4" />
                            {language === 'hindi' ? 'फिल्टर' : 'Filters'}
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                            {language === 'hindi' ? 'कीमत' : 'Price'} <ChevronDown className="w-3 h-3" />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                            {language === 'hindi' ? 'रेटिंग' : 'Rating'} <ChevronDown className="w-3 h-3" />
                        </button>
                    </div>
                    <div className="text-sm text-gray-500 hidden md:block">
                        {language === 'hindi' ? 'लोकप्रियता के आधार पर' : 'Sorted by Popularity'}
                    </div>
                </div>

                {/* Products Grid */}
                {categoryProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {categoryProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <Filter className="w-10 h-10 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t.NoResults}</h3>
                        <p className="text-gray-500">
                            {language === 'hindi' ? 'जल्द ही उत्पाद जोड़े जाएंगे' : 'Check back later for new arrivals'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
