'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Heart } from 'lucide-react';
import { Product } from '@/data/mock-data';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { language } = useLanguage();

    return (
        <Link href={`/products/${product.id}`} className="group block h-full">
            <div className="bg-white rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full border border-gray-100 group-hover:border-primary/20">
                {/* Image */}
                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                    <Image
                        src={product.images[0]}
                        alt={language === 'hindi' ? product.titleHi : product.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <button
                        className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors z-10"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    >
                        <Heart className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
                    </button>
                    {product.variety && (
                        <span className="absolute top-2 left-2 bg-black/50 backdrop-blur-md text-white px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider shadow-sm border border-white/10">
                            {language === 'hindi' ? product.varietyHi : product.variety}
                        </span>
                    )}
                </div>

                {/* Content */}
                <div className="p-3">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-bold text-gray-800 line-clamp-1 group-hover:text-primary transition-colors">
                            {language === 'hindi' ? product.titleHi : product.title}
                        </h3>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-2.5 font-medium">
                        <MapPin className="w-3 h-3 flex-shrink-0 text-primary-light" />
                        <span className="line-clamp-1">
                            {language === 'hindi'
                                ? `${product.location.districtHi}, ${product.location.stateHi}`
                                : `${product.location.district}, ${product.location.state}`}
                        </span>
                    </div>

                    <div className="flex items-end justify-between pt-2 border-t border-gray-50">
                        <div>
                            <p className="text-sm font-extrabold text-primary-dark leading-none">
                                ₹{product.price.toLocaleString('en-IN')}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-0.5">
                                {language === 'hindi' ? 'प्रति क्विंटल' : 'per quintal'}
                            </p>
                        </div>
                        <span className="text-[10px] font-semibold text-primary bg-primary/5 px-2 py-1 rounded-full">
                            {language === 'hindi' ? 'अभी खरीदें' : 'Buy Now'}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
