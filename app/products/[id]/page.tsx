'use client';

import { useParams } from 'next/navigation';
import { products, categories } from '@/data/mock-data';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, MapPin, Phone, MessageCircle, User, Package } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function ProductDetailPage() {
    const params = useParams();
    const { language, t } = useLanguage();
    const productId = params.id as string;
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const product = products.find((p) => p.id === productId);

    if (!product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
                <div className="text-center bg-white p-12 rounded-3xl shadow-2xl border-4 border-gray-200">
                    <div className="text-8xl mb-6">❌</div>
                    <h1 className="text-4xl font-black text-gray-800 mb-6">
                        {language === 'hindi' ? 'उत्पाद नहीं मिला' : 'Product Not Found'}
                    </h1>
                    <Link href="/" className="inline-block bg-green-600 text-white px-8 py-4 rounded-2xl font-black text-xl hover:bg-green-700 transition-all shadow-lg">
                        {language === 'hindi' ? '🏠 घर वापस' : '🏠 Go Home'}
                    </Link>
                </div>
            </div>
        );
    }

    const category = categories.find((c) => c.id === product.categoryId);
    const title = language === 'hindi' ? product.titleHi : product.title;
    const variety = language === 'hindi' ? product.varietyHi : product.variety;
    const description = language === 'hindi' ? product.descriptionHi : product.description;
    const categoryName = language === 'hindi' ? category?.nameHi : category?.name;

    const locationText = language === 'hindi'
        ? `${product.location.villageHi}, ${product.location.talukaHi}, ${product.location.districtHi}, ${product.location.stateHi}`
        : `${product.location.village}, ${product.location.taluka}, ${product.location.district}, ${product.location.state}`;

    const whatsappMessage = `Hi, I'm interested in: ${title}`;
    const whatsappLink = `https://wa.me/${product.seller.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="container-custom py-6">

                {/* Back Button */}
                <Link
                    href={`/categories/${product.categoryId}`}
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-primary font-medium mb-4 transition-colors text-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.backToSearch}</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Image Gallery - Clean & Modern */}
                    <div className="lg:col-span-7 space-y-3">
                        <div className="relative aspect-[4/3] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <Image
                                src={product.images[currentImageIndex]}
                                alt={title}
                                fill
                                className="object-cover"
                            />
                            {/* Price Badge */}
                            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-gray-100">
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">{t.price}</p>
                                <div className="text-2xl font-bold text-primary-dark">
                                    ₹{product.price.toLocaleString('en-IN')}
                                    <span className="text-sm font-normal text-gray-400 ml-1">/ {language === 'hindi' ? 'क्विंटल' : 'qt'}</span>
                                </div>
                            </div>
                        </div>

                        {product.images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden transition-all ${idx === currentImageIndex ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100 border border-gray-200'
                                            }`}
                                    >
                                        <Image src={img} alt={`${title} ${idx + 1}`} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details - Compact & Organized */}
                    <div className="lg:col-span-5 space-y-5">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            {/* Category & Variety */}
                            <div className="flex items-center gap-2 mb-3">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-[11px] font-semibold tracking-wide uppercase">
                                    {category?.icon} {categoryName}
                                </span>
                                {variety && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary-dark text-[11px] font-semibold tracking-wide uppercase">
                                        <Package className="w-3 h-3" />
                                        {variety}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-4">{title}</h1>

                            {/* Location - Clean Line */}
                            <div className="flex items-start gap-2.5 text-gray-600 mb-6 bg-gray-50/50 p-3 rounded-lg border border-gray-100/50">
                                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm leading-relaxed">{locationText}</span>
                            </div>

                            {/* Description */}
                            {description && (
                                <div className="mb-6">
                                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">{t.details}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed text-justify">{description}</p>
                                </div>
                            )}

                            {/* Seller Info - Compact */}
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-400 border border-gray-100">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Seller</p>
                                        <p className="text-sm font-bold text-gray-900">{product.seller.name}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-500 font-medium">Contact</p>
                                    <p className="text-sm font-bold text-gray-900">{product.seller.phone}</p>
                                </div>
                            </div>

                            {/* Actions - Modern Buttons */}
                            <div className="grid grid-cols-2 gap-3">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-xl font-bold hover:bg-[#20bd5a] transition-all shadow-sm hover:translate-y-[-1px] active:translate-y-[0px] text-sm"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    <span>{t.whatsapp}</span>
                                </a>
                                <a
                                    href={`tel:${product.seller.phone}`}
                                    className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-sm hover:translate-y-[-1px] active:translate-y-[0px] text-sm"
                                >
                                    <Phone className="w-4 h-4" />
                                    <span>{t.call}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
