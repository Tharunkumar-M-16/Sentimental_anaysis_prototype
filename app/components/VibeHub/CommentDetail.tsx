'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Zap, Globe, Quote } from 'lucide-react';
import type { Comment } from '../../lib/types';

interface CommentDetailProps {
    comment: Comment | null;
    sarcasmMode: boolean;
    onClose: () => void;
}

export default function CommentDetail({ comment, sarcasmMode, onClose }: CommentDetailProps) {
    if (!comment) return null;

    const sentimentColor = comment.sentiment.score > 0.3
        ? '#10B981'
        : comment.sentiment.score < -0.3
            ? '#EF4444'
            : '#6366F1';

    const langColor = comment.language === 'tamil'
        ? '#2D8B8B'
        : comment.language === 'tanglish'
            ? '#1B9EAA'
            : '#0EA5E9';

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="glass-strong rounded-2xl p-6 relative"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                >
                    <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <MessageCircle className="w-5 h-5" style={{ color: sentimentColor }} />
                    <div className="flex gap-2 flex-wrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{ background: `${sentimentColor}20`, color: sentimentColor }}>
                            {comment.sentiment.label.toUpperCase()} ({(comment.sentiment.score * 100).toFixed(0)}%)
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{ background: `${langColor}20`, color: langColor }}>
                            <Globe className="w-3 h-3 inline mr-0.5" />
                            {comment.language.toUpperCase()}
                        </span>
                        {comment.sarcasm.detected && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                                style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B' }}>
                                <Zap className="w-3 h-3 inline mr-0.5" />
                                SARCASM ({(comment.sarcasm.confidence * 100).toFixed(0)}%)
                            </span>
                        )}
                    </div>
                </div>

                {/* Original Text */}
                <div className="mb-4">
                    <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                        Original Comment
                    </div>
                    <div className="glass rounded-xl p-4 text-sm" style={{ color: 'var(--text-primary)' }}>
                        <Quote className="w-4 h-4 inline mr-1 opacity-30" />
                        {comment.text}
                    </div>
                </div>

                {/* Sarcasm Analysis */}
                {sarcasmMode && comment.sarcasm.detected && comment.sarcasm.literal_meaning && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-3"
                    >
                        <div className="text-[10px] uppercase tracking-wider flex items-center gap-1"
                            style={{ color: '#F59E0B' }}>
                            <Zap className="w-3 h-3" /> Hidden Truth Analysis
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="glass rounded-xl p-3">
                                <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>What they said</div>
                                <div className="text-sm" style={{ color: '#94A3B8' }}>{comment.sarcasm.literal_meaning}</div>
                            </div>
                            <div className="glass rounded-xl p-3" style={{ borderColor: 'rgba(245, 158, 11, 0.2)' }}>
                                <div className="text-[10px] mb-1" style={{ color: '#F59E0B' }}>What they meant</div>
                                <div className="text-sm font-medium" style={{ color: '#FBBF24' }}>{comment.sarcasm.actual_meaning}</div>
                            </div>
                        </div>

                        {comment.sarcasm.cultural_note && (
                            <div className="glass rounded-xl p-3">
                                <div className="text-[10px] mb-1" style={{ color: 'var(--accent)' }}>Cultural Context</div>
                                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{comment.sarcasm.cultural_note}</div>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Metadata */}
                <div className="flex gap-4 mt-4 text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    <span>Source: {comment.source}</span>
                    {comment.author && <span>Author: {comment.author}</span>}
                    <span>Confidence: {(comment.sentiment.confidence * 100).toFixed(0)}%</span>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
