'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Zap } from 'lucide-react';

interface SarcasmToggleProps {
    enabled: boolean;
    onToggle: () => void;
}

export default function SarcasmToggle({ enabled, onToggle }: SarcasmToggleProps) {
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
                <span className="text-xs font-medium" style={{ color: enabled ? 'var(--text-muted)' : 'var(--accent)' }}>
                    <EyeOff className="w-3.5 h-3.5 inline mr-1" />
                    Surface
                </span>

                {/* 3D Toggle Switch */}
                <button
                    onClick={onToggle}
                    className="toggle-3d relative w-20 h-10 rounded-full cursor-pointer transition-all duration-500 focus:outline-none"
                    style={{
                        background: enabled
                            ? 'linear-gradient(135deg, #F59E0B, #EF4444)'
                            : 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                        boxShadow: enabled
                            ? '0 0 30px rgba(245, 158, 11, 0.4), inset 0 2px 4px rgba(255,255,255,0.1), 0 4px 20px rgba(239, 68, 68, 0.2)'
                            : '0 2px 10px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.05)',
                        border: '1px solid',
                        borderColor: enabled ? 'rgba(245, 158, 11, 0.3)' : 'rgba(255,255,255,0.1)',
                    }}
                >
                    <motion.div
                        className="absolute top-1 rounded-full w-8 h-8 flex items-center justify-center"
                        animate={{
                            left: enabled ? '2.5rem' : '0.25rem',
                            rotateY: enabled ? 180 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        style={{
                            background: enabled
                                ? 'linear-gradient(135deg, #FFF, #FDE68A)'
                                : 'linear-gradient(135deg, #94A3B8, #64748B)',
                            boxShadow: enabled
                                ? '0 2px 10px rgba(245, 158, 11, 0.5)'
                                : '0 2px 6px rgba(0,0,0,0.3)',
                        }}
                    >
                        {enabled ? (
                            <Zap className="w-4 h-4 text-amber-600" />
                        ) : (
                            <div className="w-1 h-4 bg-gray-400 rounded-full" />
                        )}
                    </motion.div>
                </button>

                <span className="text-xs font-medium" style={{ color: enabled ? '#F59E0B' : 'var(--text-muted)' }}>
                    <Eye className="w-3.5 h-3.5 inline mr-1" />
                    Hidden Truth
                </span>
            </div>

            <motion.p
                className="text-[11px] max-w-[280px] text-center"
                style={{ color: 'var(--text-muted)' }}
                animate={{ color: enabled ? '#F59E0B' : '#475569' }}
            >
                {enabled
                    ? '⚡ Revealing actual intent behind sarcastic comments'
                    : 'Showing surface-level sentiment analysis'}
            </motion.p>
        </div>
    );
}
