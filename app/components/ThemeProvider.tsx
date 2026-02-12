'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Language } from '../lib/types';

interface ThemeContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    accentColor: string;
    glowColor: string;
}

const ThemeContext = createContext<ThemeContextType>({
    language: 'english',
    setLanguage: () => { },
    accentColor: '#0EA5E9',
    glowColor: 'rgba(14, 165, 233, 0.4)',
});

const COLORS: Record<Language, { accent: string; glow: string }> = {
    english: { accent: '#0EA5E9', glow: 'rgba(14, 165, 233, 0.4)' },
    tamil: { accent: '#2D8B8B', glow: 'rgba(45, 139, 139, 0.4)' },
    tanglish: { accent: '#1B9EAA', glow: 'rgba(27, 158, 170, 0.4)' },
    other: { accent: '#6366F1', glow: 'rgba(99, 102, 241, 0.4)' },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [language, setLang] = useState<Language>('english');

    const setLanguage = useCallback((lang: Language) => {
        setLang(lang);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute('data-lang', language);
    }, [language]);

    const value = {
        language,
        setLanguage,
        accentColor: COLORS[language].accent,
        glowColor: COLORS[language].glow,
    };

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    return useContext(ThemeContext);
}
