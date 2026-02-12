'use client';

import React, { useCallback, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Link, Type, FileText, Image, X, Sparkles } from 'lucide-react';
import { GlowButton } from './ui/GlassCard';
import { useTheme } from './ThemeProvider';
import { detectLanguage } from '../lib/language-detect';
import type { UploadedFile } from '../lib/types';

interface DropzoneProps {
    onAnalyze: (data: { files: File[]; urls: string[]; text: string }) => void;
    isAnalyzing: boolean;
}

export default function Dropzone({ onAnalyze, isAnalyzing }: DropzoneProps) {
    const [dragOver, setDragOver] = useState(false);
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [rawFiles, setRawFiles] = useState<File[]>([]);
    const [urlInput, setUrlInput] = useState('');
    const [urls, setUrls] = useState<string[]>([]);
    const [text, setText] = useState('');
    const [detectedLang, setDetectedLang] = useState<string>('');
    const { setLanguage } = useTheme();
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Language detection on text input
    useEffect(() => {
        if (text.length > 5) {
            const lang = detectLanguage(text);
            setDetectedLang(lang);
            setLanguage(lang);
        } else {
            setDetectedLang('');
        }
    }, [text, setLanguage]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const droppedFiles = Array.from(e.dataTransfer.files);
        addFiles(droppedFiles);
    }, []);

    const addFiles = (newFiles: File[]) => {
        const fileObjs: UploadedFile[] = newFiles.map((f) => ({
            id: Math.random().toString(36).slice(2),
            name: f.name,
            type: f.type,
            size: f.size,
            preview: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined,
        }));
        setFiles((prev) => [...prev, ...fileObjs]);
        setRawFiles((prev) => [...prev, ...newFiles]);
    };

    const removeFile = (id: string) => {
        const idx = files.findIndex((f) => f.id === id);
        setFiles((prev) => prev.filter((f) => f.id !== id));
        setRawFiles((prev) => prev.filter((_, i) => i !== idx));
    };

    const addUrl = () => {
        if (urlInput.trim() && (urlInput.includes('youtube') || urlInput.includes('youtu.be') || urlInput.includes('reddit') || urlInput.includes('twitter') || urlInput.includes('x.com'))) {
            setUrls((prev) => [...prev, urlInput.trim()]);
            setUrlInput('');
        }
    };

    const handleSubmit = () => {
        onAnalyze({ files: rawFiles, urls, text });
    };

    const hasContent = files.length > 0 || urls.length > 0 || text.trim().length > 0;

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Main Dropzone */}
            <motion.div
                className={`dropzone p-8 md:p-12 text-center relative overflow-hidden ${dragOver ? 'drag-over' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Animated Background Glow */}
                <div
                    className="absolute inset-0 opacity-30 pointer-events-none transition-opacity duration-500"
                    style={{
                        background: dragOver
                            ? `radial-gradient(circle at 50% 50%, var(--accent-glow), transparent 70%)`
                            : 'none',
                    }}
                />

                {/* Upload Icon */}
                <motion.div
                    className="mb-6"
                    animate={{ y: dragOver ? -8 : 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                >
                    <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center glass-strong">
                        <Upload className="w-8 h-8" style={{ color: 'var(--accent)' }} />
                    </div>
                </motion.div>

                <h2 className="text-2xl font-bold mb-2 font-[family-name:var(--font-display)]" style={{ color: 'var(--text-primary)' }}>
                    The Dropzone
                </h2>
                <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
                    Drop images, PDFs, paste text, or add links — we&apos;ll analyze everything
                </p>

                {/* Input Types Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {/* File Upload */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="glass rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:border-white/20"
                    >
                        <div className="flex gap-2">
                            <Image className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                            <FileText className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        </div>
                        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                            Images & Documents
                        </span>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            PNG, JPG, PDF, TXT
                        </span>
                    </button>

                    {/* URL Input */}
                    <div className="glass rounded-xl p-4 flex flex-col items-center gap-2">
                        <Link className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <div className="flex w-full gap-1">
                            <input
                                type="text"
                                placeholder="Paste YouTube link..."
                                value={urlInput}
                                onChange={(e) => setUrlInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addUrl()}
                                className="flex-1 bg-white/5 rounded-lg px-3 py-1.5 text-xs border border-white/10 focus:border-[var(--accent)] outline-none transition-colors"
                                style={{ color: 'var(--text-primary)' }}
                            />
                            <button
                                onClick={addUrl}
                                className="px-2 py-1 rounded-lg text-xs font-medium transition-colors"
                                style={{ background: 'var(--accent)', color: 'white' }}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Text Input */}
                    <div className="glass rounded-xl p-4 flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2">
                            <Type className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                            {detectedLang && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                                    style={{ background: 'var(--accent)', color: 'white' }}
                                >
                                    {detectedLang.toUpperCase()}
                                </motion.span>
                            )}
                        </div>
                        <textarea
                            placeholder="Type or paste comments (Tamil, English, Tanglish)..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            rows={2}
                            className="w-full bg-white/5 rounded-lg px-3 py-2 text-xs border border-white/10 focus:border-[var(--accent)] outline-none resize-none transition-colors"
                            style={{ color: 'var(--text-primary)' }}
                        />
                    </div>
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.txt"
                    className="hidden"
                    onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))}
                />

                {/* Uploaded Files Preview */}
                <AnimatePresence>
                    {files.length > 0 && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-wrap gap-3 mb-4 justify-center overflow-hidden"
                        >
                            {files.map((file) => (
                                <motion.div
                                    key={file.id}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.8, opacity: 0 }}
                                    className="glass rounded-lg px-3 py-2 flex items-center gap-2 text-xs"
                                >
                                    {file.preview ? (
                                        <img src={file.preview} alt="" className="w-8 h-8 rounded object-cover" />
                                    ) : (
                                        <FileText className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                                    )}
                                    <span style={{ color: 'var(--text-secondary)' }}>{file.name}</span>
                                    <button onClick={() => removeFile(file.id)} className="hover:text-red-400 transition-colors">
                                        <X className="w-3 h-3" />
                                    </button>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Added URLs */}
                <AnimatePresence>
                    {urls.length > 0 && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-wrap gap-2 mb-4 justify-center overflow-hidden"
                        >
                            {urls.map((url, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="glass rounded-full px-3 py-1 text-xs flex items-center gap-1"
                                >
                                    <Link className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                                    <span className="max-w-[200px] truncate" style={{ color: 'var(--text-secondary)' }}>{url}</span>
                                    <button onClick={() => setUrls((prev) => prev.filter((_, j) => j !== i))} className="hover:text-red-400">
                                        <X className="w-3 h-3" />
                                    </button>
                                </motion.span>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Analyze Button */}
                <AnimatePresence>
                    {hasContent && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                        >
                            <GlowButton onClick={handleSubmit} loading={isAnalyzing} disabled={isAnalyzing}>
                                <Sparkles className="w-4 h-4" />
                                {isAnalyzing ? 'Analyzing...' : 'Analyze Vibes'}
                            </GlowButton>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
