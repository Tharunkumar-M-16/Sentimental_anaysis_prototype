'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { WordCloudItem } from '../../lib/types';

interface LanguageCloudProps {
    words: WordCloudItem[];
    onWordClick: (word: string) => void;
    activeWord?: string;
}

interface LayoutWord {
    text: string;
    value: number;
    language: string;
    sentiment: string;
    x: number;
    y: number;
    fontSize: number;
    rotate: number;
}

export default function LanguageCloud({ words, onWordClick, activeWord }: LanguageCloudProps) {
    const [layoutWords, setLayoutWords] = useState<LayoutWord[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    const layoutCloud = useCallback(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const cw = rect.width;
        const ch = rect.height;
        const maxVal = Math.max(...words.map((w) => w.value));
        const minVal = Math.min(...words.map((w) => w.value));

        // Simple spiral placement
        const placed: LayoutWord[] = [];
        const sorted = [...words].sort((a, b) => b.value - a.value);

        sorted.forEach((word, i) => {
            const normalizedVal = (word.value - minVal) / (maxVal - minVal || 1);
            const fontSize = 12 + normalizedVal * 28;
            const angle = i * 0.8;
            const radius = 20 + i * 12;
            const x = cw / 2 + Math.cos(angle) * radius * (cw / 600);
            const y = ch / 2 + Math.sin(angle) * radius * (ch / 400);
            const rotate = (Math.random() - 0.5) * 20;

            placed.push({
                text: word.text,
                value: word.value,
                language: word.language,
                sentiment: word.sentiment,
                x: Math.max(40, Math.min(cw - 40, x)),
                y: Math.max(20, Math.min(ch - 20, y)),
                fontSize,
                rotate,
            });
        });

        setLayoutWords(placed);
    }, [words]);

    useEffect(() => {
        layoutCloud();
        const handleResize = () => layoutCloud();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [layoutCloud]);

    const getSentimentColor = (sentiment: string, language: string) => {
        if (language === 'tamil') {
            return sentiment === 'positive' ? '#2D8B8B' : sentiment === 'negative' ? '#EF4444' : '#6366F1';
        }
        return sentiment === 'positive' ? '#10B981' : sentiment === 'negative' ? '#EF4444' : '#6366F1';
    };

    return (
        <div
            ref={containerRef}
            className="glass rounded-2xl p-6 relative overflow-hidden"
            style={{ height: '320px' }}
        >
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
                Language Cloud
            </h3>

            <div className="relative w-full h-full">
                <AnimatePresence>
                    {layoutWords.map((word, i) => (
                        <motion.button
                            key={word.text}
                            className="absolute cursor-pointer font-semibold transition-all duration-200 hover:scale-110 focus:outline-none"
                            style={{
                                left: word.x,
                                top: word.y,
                                fontSize: `${word.fontSize}px`,
                                color: getSentimentColor(word.sentiment, word.language),
                                opacity: activeWord && activeWord !== word.text ? 0.3 : 0.9,
                                transform: `translate(-50%, -50%) rotate(${word.rotate}deg)`,
                                textShadow: activeWord === word.text
                                    ? `0 0 20px ${getSentimentColor(word.sentiment, word.language)}`
                                    : 'none',
                                fontFamily: word.language === 'tamil' ? '"Noto Sans Tamil", sans-serif' : 'var(--font-display)',
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: activeWord && activeWord !== word.text ? 0.3 : 0.9, scale: 1 }}
                            transition={{ delay: i * 0.03, type: 'spring', stiffness: 200 }}
                            onClick={() => onWordClick(word.text)}
                            whileHover={{
                                scale: 1.2,
                                textShadow: `0 0 20px ${getSentimentColor(word.sentiment, word.language)}`,
                            }}
                        >
                            {word.text}
                            {word.language !== 'english' && (
                                <span className="ml-1 text-[8px] align-super opacity-50">
                                    {word.language === 'tamil' ? 'த' : 'T'}
                                </span>
                            )}
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
