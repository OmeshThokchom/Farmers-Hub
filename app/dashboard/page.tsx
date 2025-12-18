'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { products } from '@/data/mock-data';
import Link from 'next/link';
import { Package, Edit, Trash2, Eye, Plus } from 'lucide-react';

export default function DashboardPage() {
    const { language } = useLanguage();
    const userProducts = products.slice(0, 3);

    const stats = [
        { label: language === 'hindi' ? 'उत्पाद' : 'Products', value: userProducts.length, icon: Package, color: 'text-blue-600 bg-blue-50' },
        { label: language === 'hindi' ? 'व्यू' : 'Views', value: '1.2k', icon: Eye, color: 'text-green-600 bg-green-50' },
        { label: language === 'hindi' ? 'सक्रिय' : 'Active', value: userProducts.length, icon: Package, color: 'text-purple-600 bg-purple-50' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-6">
            <div className="container-custom">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {language === 'hindi' ? 'डैशबोर्ड' : 'Dashboard'}
                        </h1>
                        <p className="text-sm text-gray-500">
                            {language === 'hindi' ? 'अपने उत्पाद प्रबंधित करें' : 'Manage your products'}
                        </p>
                    </div>
                    <Link
                        href="/upload"
                        className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center gap-1.5 text-sm"
                    >
                        <Plus className="w-4 h-4" />
                        {language === 'hindi' ? 'नया उत्पाद' : 'New Product'}
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-lg border border-gray-200 p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                                <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Products List */}
                <div className="bg-white rounded-lg border border-gray-200">
                    <div className="p-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">
                            {language === 'hindi' ? 'मेरे उत्पाद' : 'My Products'}
                        </h2>
                    </div>

                    {userProducts.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                            {userProducts.map((product) => (
                                <div key={product.id} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex gap-3">
                                        <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            <img
                                                src={product.images[0]}
                                                alt={language === 'hindi' ? product.titleHi : product.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                                                {language === 'hindi' ? product.titleHi : product.title}
                                            </h3>
                                            <p className="text-xs text-gray-500 mb-1">
                                                {language === 'hindi' ? product.location.districtHi : product.location.district}
                                            </p>
                                            <p className="text-sm font-semibold text-gray-900">
                                                ₹{product.price.toLocaleString('en-IN')}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Link
                                                href={`/products/${product.id}`}
                                                className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Link>
                                            <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-700">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 border border-red-200 rounded-lg text-red-500 hover:bg-red-50">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-8 text-center">
                            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-sm text-gray-500 mb-3">
                                {language === 'hindi' ? 'कोई उत्पाद नहीं' : 'No products yet'}
                            </p>
                            <Link
                                href="/upload"
                                className="inline-block bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm"
                            >
                                {language === 'hindi' ? 'उत्पाद जोड़ें' : 'Add Product'}
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
