'use client';

import React from 'react';
import { Volume2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { speak } from '@/utils/voice';

interface VoiceButtonProps {
    text: string;
    className?: string;
    iconOnly?: boolean;
}

export default function VoiceButton({ text, className = '', iconOnly = false }: VoiceButtonProps) {
    const { language } = useLanguage();

    const handleSpeak = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        speak(text, language);
    };

    return (
        <button
            onClick={handleSpeak}
            className={`inline-flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-all shadow-md ${className}`}
            aria-label="Listen"
        >
            <Volume2 className="w-4 h-4" />
            {!iconOnly && <span className="text-sm">Listen</span>}
        </button>
    );
}
