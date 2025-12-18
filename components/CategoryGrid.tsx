'use client';

import React from 'react';
import { Volume2 } from 'lucide-react';
import { categories } from '@/data/mock-data';
import { useLanguage } from '@/contexts/LanguageContext';
import { speak } from '@/utils/voice';
import Link from 'next/link';

interface CategoryGridProps {
    onCategoryClick?: (categoryId: string) => void;
    showClose?: boolean;
    onClose?: () => void;
}

export default function CategoryGrid({ onCategoryClick, showClose = false, onClose }: CategoryGridProps) {
    const { language, t } = useLanguage();

    const handleCategoryClick = (categoryId: string, categoryName: string) => {
        speak(categoryName, language);
        onCategoryClick?.(categoryId);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 border-3 border-gray-50">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-2">{t.categories}</h3>
                    <p className="text-xl text-gray-600 font-normal">
                        {language === 'hindi' ? 'नीचे से चुनें 👇' : 'Choose from below 👇'}
                    </p>
                </div>
                {showClose && (
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-4xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-full w-14 h-14 flex items-center justify-center transition-all"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {categories.map((cat) => (
                    <Link
                        key={cat.id}
                        href={`/categories/${cat.id}`}
                        onClick={() => handleCategoryClick(cat.id, language === 'hindi' ? cat.nameHi : cat.name)}
                        className={`${cat.color} ${cat.hoverColor} p-6 sm:p-8 rounded-2xl border-3 border-transparent hover:border-gray-300 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-sm hover:shadow-lg relative group min-h-44 flex flex-col items-center justify-center`}
                    >
                        {/* Voice indicator */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Volume2 className="w-5 h-5 text-gray-600" />
                        </div>

                        {/* Large emoji */}
                        <div className="text-7xl sm:text-7xl mb-4 text-center">{cat.icon}</div>

                        {/* Category name */}
                        <div className="text-lg sm:text-xl font-semibold text-gray-900 text-center leading-tight">
                            {language === 'hindi' ? cat.nameHi : cat.name}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
