'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, Upload, Home, Package, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const { language, setLanguage, t } = useLanguage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            {/* Top Bar */}
            {/* Top Bar - Compact */}
            <div className="bg-primary-dark text-white py-1">
                <div className="container-custom flex justify-between items-center text-[11px] font-medium tracking-wide">
                    <span>{language === 'hindi' ? 'किसान बाजार में आपका स्वागत है' : 'Welcome to Farmer Market'}</span>
                    <button
                        onClick={() => setLanguage(language === 'hindi' ? 'english' : 'hindi')}
                        className="hover:text-secondary transition-colors"
                    >
                        {language === 'hindi' ? 'English' : 'हिंदी'}
                    </button>
                </div>
            </div>

            {/* Main Header */}
            <div className="container-custom py-2">
                <div className="flex items-center justify-between gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-lg font-bold text-gray-900 leading-tight">
                                {language === 'hindi' ? 'किसान बाजार' : 'Farmer Market'}
                            </h1>
                        </div>
                    </Link>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-lg">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder={language === 'hindi' ? 'उत्पाद खोजें...' : 'Search products...'}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/upload"
                            className="hidden lg:flex items-center gap-1.5 bg-primary text-white px-3 py-2 rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium"
                        >
                            <Upload className="w-4 h-4" />
                            {language === 'hindi' ? 'बेचें' : 'Sell'}
                        </Link>

                        <Link href="/dashboard" className="text-gray-600 hover:text-primary transition-colors p-1">
                            <User className="w-5 h-5" />
                        </Link>

                        <Link href="/cart" className="text-gray-600 hover:text-primary transition-colors relative p-1">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium text-[10px]">
                                0
                            </span>
                        </Link>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-gray-600 p-1"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Navigation - Compact & Clean */}
                <nav className="hidden md:flex items-center gap-6 mt-2 pt-2 border-t border-gray-100/50">
                    <Link href="/" className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-primary transition-colors uppercase tracking-tight">
                        <Home className="w-3.5 h-3.5" />
                        {language === 'hindi' ? 'होम' : 'Home'}
                    </Link>
                    <Link href="/products" className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-primary transition-colors uppercase tracking-tight">
                        <Package className="w-3.5 h-3.5" />
                        {language === 'hindi' ? 'सभी उत्पाद' : 'All Products'}
                    </Link>
                    <Link href="/categories/vegetables" className="text-xs font-semibold text-gray-600 hover:text-primary transition-colors uppercase tracking-tight">
                        {language === 'hindi' ? 'सब्जियां' : 'Vegetables'}
                    </Link>
                    <Link href="/categories/fruits" className="text-xs font-semibold text-gray-600 hover:text-primary transition-colors uppercase tracking-tight">
                        {language === 'hindi' ? 'फल' : 'Fruits'}
                    </Link>
                    <Link href="/categories/grains" className="text-xs font-semibold text-gray-600 hover:text-primary transition-colors uppercase tracking-tight">
                        {language === 'hindi' ? 'अनाज' : 'Grains'}
                    </Link>
                    <Link href="/categories/dairy" className="text-xs font-semibold text-gray-600 hover:text-primary transition-colors uppercase tracking-tight">
                        {language === 'hindi' ? 'डेयरी' : 'Dairy'}
                    </Link>
                </nav>

                {/* Mobile Search - Compact */}
                <div className="md:hidden mt-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder={language === 'hindi' ? 'खोजें...' : 'Search...'}
                            className="w-full pl-8 pr-4 py-1.5 border border-gray-200 bg-gray-50 rounded-full focus:outline-none focus:ring-1 focus:ring-primary text-sm shadow-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {
                mobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200 absolute w-full shadow-lg">
                        <nav className="container-custom py-2 space-y-1">
                            <Link href="/" className="block py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                                {language === 'hindi' ? 'होम' : 'Home'}
                            </Link>
                            <Link href="/products" className="block py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                                {language === 'hindi' ? 'सभी उत्पाद' : 'All Products'}
                            </Link>
                            <Link href="/upload" className="block py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                                {language === 'hindi' ? 'बेचें' : 'Sell Product'}
                            </Link>
                            <Link href="/dashboard" className="block py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                                {language === 'hindi' ? 'डैशबोर्ड' : 'Dashboard'}
                            </Link>
                        </nav>
                    </div>
                )
            }
        </header >
    );
}
