'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Languages, MessageSquare, Filter, BarChart3 } from 'lucide-react';
import { GlassCard, AnimatedCounter } from '../ui/GlassCard';
import type { AnalysisResult } from '../../lib/types';

interface SentimentCardsProps {
    data: AnalysisResult;
    sarcasmMode: boolean;
}

export default function SentimentCards({ data, sarcasmMode }: SentimentCardsProps) {
    const scoreColor = data.sentiment_summary.overall_score > 0.3
        ? '#10B981'
        : data.sentiment_summary.overall_score < -0.3
            ? '#EF4444'
            : '#6366F1';

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Overall Score */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard className="text-center relative overflow-hidden">
                    {/* Radial gauge background */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                            <circle cx="50" cy="50" r="40" fill="none" stroke={scoreColor} strokeWidth="3"
                                strokeDasharray={`${(data.sentiment_summary.overall_score + 1) / 2 * 251} 251`}
                                transform="rotate(-90 50 50)"
                            />
                        </svg>
                    </div>
                    <TrendingUp className="w-5 h-5 mx-auto mb-2" style={{ color: scoreColor }} />
                    <AnimatedCounter
                        value={Math.round(data.sentiment_summary.overall_score * 100)}
                        label="Overall Vibe"
                        suffix="%"
                    />
                    <div className="mt-2 text-[10px] px-2 py-0.5 rounded-full mx-auto w-fit"
                        style={{ background: `${scoreColor}20`, color: scoreColor }}>
                        {data.sentiment_summary.confidence * 100}% confident
                    </div>
                </GlassCard>
            </motion.div>

            {/* Distribution */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
            >
                <GlassCard className="text-center">
                    <BarChart3 className="w-5 h-5 mx-auto mb-2" style={{ color: 'var(--accent)' }} />
                    <div className="text-xs font-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Distribution</div>
                    <div className="flex gap-1 h-16 items-end justify-center">
                        {(['positive', 'neutral', 'negative'] as const).map((k) => {
                            const val = data.sentiment_summary.distribution[k];
                            const colors = { positive: '#10B981', neutral: '#6366F1', negative: '#EF4444' };
                            return (
                                <div key={k} className="flex flex-col items-center gap-1">
                                    <span className="text-[10px] font-medium" style={{ color: colors[k] }}>{val}%</span>
                                    <motion.div
                                        className="w-5 rounded-t-sm"
                                        initial={{ height: 0 }}
                                        animate={{ height: `${val * 0.5}px` }}
                                        transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                                        style={{ background: colors[k], minHeight: 4 }}
                                    />
                                    <span className="text-[8px]" style={{ color: 'var(--text-muted)' }}>{k[0].toUpperCase()}</span>
                                </div>
                            );
                        })}
                    </div>
                </GlassCard>
            </motion.div>

            {/* Sarcasm */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <GlassCard className={`text-center ${sarcasmMode ? 'glow-accent' : ''}`}
                    style={sarcasmMode ? { borderColor: 'rgba(245, 158, 11, 0.3)' } : {}}>
                    <AlertTriangle className="w-5 h-5 mx-auto mb-2" style={{ color: '#F59E0B' }} />
                    <AnimatedCounter
                        value={data.sarcasm_analysis.detected_instances}
                        label="Sarcasm Detected"
                    />
                </GlassCard>
            </motion.div>

            {/* Language Breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
            >
                <GlassCard className="text-center">
                    <Languages className="w-5 h-5 mx-auto mb-2" style={{ color: 'var(--accent)' }} />
                    <div className="text-xs font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Languages</div>
                    <div className="space-y-1.5">
                        {([
                            ['Tamil', data.language_breakdown.tamil, '#2D8B8B'],
                            ['English', data.language_breakdown.english, '#0EA5E9'],
                            ['Tanglish', data.language_breakdown.tanglish, '#1B9EAA'],
                        ] as const).map(([label, count, color]) => (
                            <div key={label} className="flex items-center gap-2">
                                <span className="text-[10px] w-14 text-right" style={{ color: 'var(--text-muted)' }}>{label}</span>
                                <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                                    <motion.div
                                        className="h-full rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(count / (data.language_breakdown.tamil + data.language_breakdown.english + data.language_breakdown.tanglish)) * 100}%` }}
                                        transition={{ delay: 0.4, duration: 0.8 }}
                                        style={{ background: color }}
                                    />
                                </div>
                                <span className="text-[10px] w-6" style={{ color }}>{count}</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </motion.div>

            {/* Comments Count */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <GlassCard className="text-center">
                    <MessageSquare className="w-5 h-5 mx-auto mb-2" style={{ color: 'var(--accent)' }} />
                    <AnimatedCounter
                        value={data.source_metadata.total_comments}
                        label="Total Comments"
                    />
                </GlassCard>
            </motion.div>

            {/* Spam Filtered */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
            >
                <GlassCard className="text-center">
                    <Filter className="w-5 h-5 mx-auto mb-2" style={{ color: '#EF4444' }} />
                    <AnimatedCounter
                        value={data.source_metadata.filtered_spam}
                        label="Spam Filtered"
                    />
                </GlassCard>
            </motion.div>
        </div>
    );
}
