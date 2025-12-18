'use client';

import React from 'react';
import { Volume2, LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { speak } from '@/utils/voice';

interface ActionCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    gradient: string;
    iconColor: string;
    onClick?: () => void;
}

export default function ActionCard({
    icon: Icon,
    title,
    description,
    gradient,
    iconColor,
    onClick,
}: ActionCardProps) {
    const { language } = useLanguage();

    const handleClick = () => {
        speak(title, language);
        onClick?.();
    };

    return (
        <button
            onClick={handleClick}
            className={`relative group ${gradient} text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 w-full`}
        >
            <div className="absolute top-4 right-4">
                <Volume2 className="w-6 h-6 opacity-70" />
            </div>
            <div className="flex flex-col items-center gap-4">
                <div className={`bg-white ${iconColor} p-6 rounded-full`}>
                    <Icon className="w-16 h-16" />
                </div>
                <h2 className="text-3xl font-bold">{title}</h2>
                <p className="text-white/90 text-lg">{description}</p>
            </div>
        </button>
    );
}
