'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/mock-data';
import { SlidersHorizontal, X } from 'lucide-react';

export default function ProductsPage() {
    const { language } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [sortBy, setSortBy] = useState<string>('newest');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
    const [showFilters, setShowFilters] = useState(false);

    const filteredProducts = products.filter(product => {
        if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
        if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
        return true;
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low': return a.price - b.price;
            case 'price-high': return b.price - a.price;
            case 'name': return a.title.localeCompare(b.title);
            default: return b.postedDate.getTime() - a.postedDate.getTime();
        }
    });

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container-custom py-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">
                            {language === 'hindi' ? 'सभी उत्पाद' : 'All Products'}
                        </h1>
                        <p className="text-sm text-gray-500">
                            {sortedProducts.length} {language === 'hindi' ? 'उत्पाद' : 'products'}
                        </p>
                    </div>

                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="lg:hidden flex items-center gap-1.5 bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium"
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        {language === 'hindi' ? 'फ़िल्टर' : 'Filters'}
                    </button>
                </div>

                <div className="flex gap-5">
                    {/* Sidebar */}
                    <div className={`${showFilters ? 'fixed inset-0 z-50 bg-black/50 lg:relative lg:bg-transparent' : 'hidden'} lg:block`}>
                        <div className={`${showFilters ? 'absolute right-0 top-0 h-full w-72 bg-white p-4 shadow-lg lg:relative lg:shadow-none lg:p-0' : ''} lg:w-56 flex-shrink-0`}>
                            {showFilters && (
                                <div className="flex items-center justify-between mb-4 lg:hidden">
                                    <h3 className="font-semibold">{language === 'hindi' ? 'फ़िल्टर' : 'Filters'}</h3>
                                    <button onClick={() => setShowFilters(false)}>
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            )}

                            <div className="bg-white rounded-lg border border-gray-200 p-4 lg:sticky lg:top-24">
                                <h3 className="font-medium text-gray-900 mb-3 hidden lg:block">
                                    {language === 'hindi' ? 'फ़िल्टर' : 'Filters'}
                                </h3>

                                {/* Category */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        {language === 'hindi' ? 'श्रेणी' : 'Category'}
                                    </label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="all">{language === 'hindi' ? 'सभी' : 'All'}</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>
                                                {language === 'hindi' ? cat.nameHi : cat.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Price */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        {language === 'hindi' ? 'अधिकतम मूल्य' : 'Max Price'}
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="200000"
                                        step="5000"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                        className="w-full accent-primary"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                                        <span>₹0</span>
                                        <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        setSelectedCategory('all');
                                        setPriceRange([0, 200000]);
                                    }}
                                    className="w-full bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                                >
                                    {language === 'hindi' ? 'रीसेट' : 'Reset'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div className="flex-1 min-w-0">
                        {/* Sort */}
                        <div className="bg-white rounded-lg border border-gray-200 p-3 mb-4 flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                                {language === 'hindi' ? 'क्रमबद्ध:' : 'Sort:'}
                            </span>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="newest">{language === 'hindi' ? 'नवीनतम' : 'Newest'}</option>
                                <option value="price-low">{language === 'hindi' ? 'मूल्य ↑' : 'Price ↑'}</option>
                                <option value="price-high">{language === 'hindi' ? 'मूल्य ↓' : 'Price ↓'}</option>
                                <option value="name">{language === 'hindi' ? 'नाम' : 'Name'}</option>
                            </select>
                        </div>

                        {sortedProducts.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {sortedProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                <p className="text-gray-500">
                                    {language === 'hindi' ? 'कोई उत्पाद नहीं मिला' : 'No products found'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
