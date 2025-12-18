'use client';

import { jobs } from '@/data/mock-data';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, Briefcase, MapPin, MessageCircle, Phone, Tractor, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function JobsPage() {
    const { language, t } = useLanguage();

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50">
            <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-3 text-green-600 hover:text-green-700 font-black mb-6 bg-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all text-xl border-2 border-green-200"
                    >
                        <ArrowLeft className="w-7 h-7" strokeWidth={3} />
                        <span>{t.backToSearch}</span>
                        <span className="text-2xl">🏠</span>
                    </Link>

                    <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border-4 border-orange-200">
                        <div className="flex items-center gap-6">
                            <div className="bg-orange-100 p-6 rounded-3xl shadow-lg border-4 border-orange-300">
                                <div className="text-8xl">💼</div>
                            </div>
                            <div className="flex-1">
                                <h1 className="text-5xl sm:text-6xl font-black text-gray-900 mb-3">{t.findJobs}</h1>
                                <div className="bg-orange-100 px-6 py-3 rounded-2xl border-2 border-orange-300 inline-block">
                                    <p className="text-2xl font-black text-orange-700">
                                        {jobs.length} {language === 'hindi' ? 'नौकरियां उपलब्ध' : 'Jobs Available'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Jobs List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job) => {
                        const title = language === 'hindi' ? job.titleHi : job.title;
                        const description = language === 'hindi' ? job.descriptionHi : job.description;
                        const location = language === 'hindi' ? job.locationHi : job.location;
                        const salaryPeriod = language === 'hindi'
                            ? (job.salary.period === 'day' ? 'प्रति दिन' : 'प्रति महीने')
                            : (job.salary.period === 'day' ? 'per day' : 'per month');

                        const whatsappMessage = `Hi, I'm interested in: ${title}`;
                        const whatsappLink = `https://wa.me/${job.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

                        const jobIcon = job.type === 'farm' ? Tractor : Briefcase;
                        const JobIcon = jobIcon;
                        const jobEmoji = job.type === 'farm' ? '🚜' : '💼';

                        return (
                            <div key={job.id} className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-4 border-orange-100 hover:border-orange-300">

                                {/* Job Type Icon */}
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="bg-orange-100 p-4 rounded-2xl border-2 border-orange-300 shadow-lg">
                                        <JobIcon className="w-10 h-10 text-orange-600" strokeWidth={2.5} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-4xl mb-2">{jobEmoji}</div>
                                        <h3 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">{title}</h3>
                                    </div>
                                </div>

                                {/* Salary - Very Prominent */}
                                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl mb-6 border-4 border-green-400 shadow-lg">
                                    <div className="flex items-center gap-2 text-white mb-2">
                                        <DollarSign className="w-6 h-6" strokeWidth={3} />
                                        <p className="text-lg font-black">{t.salary}</p>
                                    </div>
                                    <p className="text-4xl font-black text-white mb-2">
                                        ₹{job.salary.min.toLocaleString('en-IN')} - ₹{job.salary.max.toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-lg font-bold text-green-100">{salaryPeriod}</p>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-3 text-gray-700 mb-6 bg-gray-50 p-4 rounded-2xl border-2 border-gray-200">
                                    <MapPin className="w-6 h-6 flex-shrink-0 text-blue-600" strokeWidth={2.5} />
                                    <span className="font-bold text-lg">{location}</span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-700 mb-6 text-lg leading-relaxed line-clamp-3 font-medium">{description}</p>

                                {/* Contact Buttons - Large with Emojis */}
                                <div className="grid grid-cols-2 gap-3">
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-4 rounded-2xl font-black hover:bg-green-600 transition-all shadow-lg border-2 border-green-400"
                                    >
                                        <MessageCircle className="w-6 h-6" strokeWidth={2.5} />
                                        <span className="hidden sm:inline text-sm">{t.whatsapp}</span>
                                        <span className="text-2xl">💬</span>
                                    </a>
                                    <a
                                        href={`tel:${job.contact.phone}`}
                                        className="flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-lg border-2 border-blue-400"
                                    >
                                        <Phone className="w-6 h-6" strokeWidth={2.5} />
                                        <span className="hidden sm:inline text-sm">{t.call}</span>
                                        <span className="text-2xl">📞</span>
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
