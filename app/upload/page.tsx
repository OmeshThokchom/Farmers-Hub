'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { categories } from '@/data/mock-data';
import { Upload, X, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
    const { language } = useLanguage();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [images, setImages] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        title: '',
        titleHi: '',
        category: '',
        variety: '',
        varietyHi: '',
        price: '',
        description: '',
        descriptionHi: '',
        village: '',
        villageHi: '',
        district: '',
        districtHi: '',
        phone: '',
        whatsapp: '',
    });

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImages(prev => [...prev, reader.result as string]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Submitting product:', { ...formData, images });
        alert(language === 'hindi' ? 'उत्पाद सफलतापूर्वक जोड़ा गया!' : 'Product added successfully!');
        router.push('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-6">
            <div className="container-custom max-w-3xl">
                {/* Header */}
                <div className="mb-5">
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                        {language === 'hindi' ? 'उत्पाद बेचें' : 'Sell Product'}
                    </h1>
                    <p className="text-sm text-gray-500">
                        {language === 'hindi' ? 'अपने उत्पाद की जानकारी भरें' : 'Fill in your product details'}
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 mb-5">
                    <div className="flex items-center justify-between">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex items-center flex-1">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-medium ${step >= s ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white text-gray-400'
                                    }`}>
                                    {step > s ? <Check className="w-4 h-4" /> : s}
                                </div>
                                {s < 3 && (
                                    <div className={`flex-1 h-0.5 mx-2 ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between mt-2 px-1">
                        <span className="text-xs text-gray-500">{language === 'hindi' ? 'जानकारी' : 'Info'}</span>
                        <span className="text-xs text-gray-500">{language === 'hindi' ? 'फोटो' : 'Photos'}</span>
                        <span className="text-xs text-gray-500">{language === 'hindi' ? 'विवरण' : 'Details'}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Step 1: Basic Info */}
                    {step === 1 && (
                        <div className="bg-white rounded-lg border border-gray-200 p-5">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                {language === 'hindi' ? 'बुनियादी जानकारी' : 'Basic Information'}
                            </h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'शीर्षक (English)' : 'Title (English)'}*
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="e.g., Fresh Tomatoes"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'शीर्षक (हिंदी)' : 'Title (Hindi)'}*
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.titleHi}
                                            onChange={(e) => setFormData({ ...formData, titleHi: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="जैसे, ताजे टमाटर"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'श्रेणी' : 'Category'}*
                                        </label>
                                        <select
                                            required
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        >
                                            <option value="">{language === 'hindi' ? 'चुनें' : 'Select'}</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>
                                                    {language === 'hindi' ? cat.nameHi : cat.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'मूल्य (₹/क्विंटल)' : 'Price (₹/quintal)'}*
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="2500"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'किस्म (English)' : 'Variety'}
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.variety}
                                            onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Hybrid"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'किस्म (हिंदी)' : 'Variety (Hindi)'}
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.varietyHi}
                                            onChange={(e) => setFormData({ ...formData, varietyHi: e.target.value })}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="संकर"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="mt-5 w-full bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm"
                            >
                                {language === 'hindi' ? 'अगला' : 'Next'}
                            </button>
                        </div>
                    )}

                    {/* Step 2: Photos */}
                    {step === 2 && (
                        <div className="bg-white rounded-lg border border-gray-200 p-5">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                {language === 'hindi' ? 'फोटो अपलोड करें' : 'Upload Photos'}
                            </h2>

                            <div className="mb-5">
                                <label htmlFor="image-upload" className="block">
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary cursor-pointer transition-colors">
                                        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                                        <p className="text-sm text-gray-600 mb-1">
                                            {language === 'hindi' ? 'क्लिक करें या फोटो यहाँ छोड़ें' : 'Click or drop photos here'}
                                        </p>
                                        <p className="text-xs text-gray-400">PNG, JPG (max 5MB)</p>
                                    </div>
                                    <input
                                        id="image-upload"
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            {images.length > 0 && (
                                <div className="grid grid-cols-3 md:grid-cols-4 gap-3 mb-5">
                                    {images.map((img, index) => (
                                        <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200">
                                            <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex-1 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                                >
                                    {language === 'hindi' ? 'पिछला' : 'Back'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep(3)}
                                    disabled={images.length === 0}
                                    className="flex-1 bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                >
                                    {language === 'hindi' ? 'अगला' : 'Next'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Details */}
                    {step === 3 && (
                        <div className="bg-white rounded-lg border border-gray-200 p-5">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                {language === 'hindi' ? 'अतिरिक्त विवरण' : 'Additional Details'}
                            </h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'विवरण (English)' : 'Description'}
                                        </label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            rows={2}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Product details..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {language === 'hindi' ? 'विवरण (हिंदी)' : 'Description (Hindi)'}
                                        </label>
                                        <textarea
                                            value={formData.descriptionHi}
                                            onChange={(e) => setFormData({ ...formData, descriptionHi: e.target.value })}
                                            rows={2}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="उत्पाद विवरण..."
                                        />
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <h3 className="text-sm font-medium text-gray-900 mb-3">
                                        {language === 'hindi' ? 'स्थान' : 'Location'}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            required
                                            value={formData.village}
                                            onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                                            placeholder="Village"
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <input
                                            type="text"
                                            required
                                            value={formData.villageHi}
                                            onChange={(e) => setFormData({ ...formData, villageHi: e.target.value })}
                                            placeholder="गाँव"
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <input
                                            type="text"
                                            required
                                            value={formData.district}
                                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                            placeholder="District"
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <input
                                            type="text"
                                            required
                                            value={formData.districtHi}
                                            onChange={(e) => setFormData({ ...formData, districtHi: e.target.value })}
                                            placeholder="जिला"
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <h3 className="text-sm font-medium text-gray-900 mb-3">
                                        {language === 'hindi' ? 'संपर्क' : 'Contact'}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder={language === 'hindi' ? 'फोन नंबर' : 'Phone'}
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <input
                                            type="tel"
                                            required
                                            value={formData.whatsapp}
                                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                            placeholder="WhatsApp"
                                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 mt-5">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="flex-1 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                                >
                                    {language === 'hindi' ? 'पिछला' : 'Back'}
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm"
                                >
                                    {language === 'hindi' ? 'प्रकाशित करें' : 'Publish'}
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}
