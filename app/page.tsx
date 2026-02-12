'use client';

import React, { useState, useCallback, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Waves } from 'lucide-react';
import { ThemeProvider } from './components/ThemeProvider';
import Dropzone from './components/Dropzone';
import ThoughtStream from './components/ThoughtStream';
import SarcasmToggle from './components/VibeHub/SarcasmToggle';
import SentimentCards from './components/VibeHub/SentimentCards';
import CommentDetail from './components/VibeHub/CommentDetail';
import LanguageCloud from './components/VibeHub/LanguageCloud';
import type { AnalysisResult, Comment } from './lib/types';
import { MOCK_WORD_CLOUD } from './lib/mock-data';

// Dynamic import for Three.js (no SSR)
const Heatmap3D = dynamic(() => import('./components/VibeHub/Heatmap3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] glass rounded-2xl flex items-center justify-center">
      <div className="animate-pulse text-sm" style={{ color: 'var(--text-muted)' }}>
        Loading 3D visualization...
      </div>
    </div>
  ),
});

function Header() {
  return (
    <header className="w-full py-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center glass-strong glow-accent">
            <Waves className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          </div>
          <div>
            <h1 className="text-xl font-bold font-[family-name:var(--font-display)] text-gradient">
              PulsePoint AI
            </h1>
            <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              Multilingual Sentiment Intelligence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] px-3 py-1 rounded-full glass" style={{ color: 'var(--text-secondary)' }}>
            <Brain className="w-3 h-3 inline mr-1" />
            AI Pipeline Ready
          </span>
        </div>
      </div>
    </header>
  );
}

function ConsensusStatement({ statement }: { statement: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-strong rounded-2xl p-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5"
        style={{
          background: 'linear-gradient(135deg, var(--accent), transparent)',
        }}
      />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            AI Consensus
          </span>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          {statement}
        </p>
      </div>
    </motion.div>
  );
}

function KeyThemes({ themes }: { themes: AnalysisResult['key_themes'] }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-secondary)' }}>
        Key Themes
      </h3>
      <div className="space-y-3">
        {themes.map((theme, i) => {
          const color = theme.sentiment > 0.3 ? '#10B981' : theme.sentiment < -0.3 ? '#EF4444' : '#6366F1';
          return (
            <motion.div
              key={theme.theme}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-8 rounded-full" style={{ background: color }} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {theme.theme}
                  </span>
                  <span className="text-xs font-medium" style={{ color }}>
                    {theme.sentiment > 0 ? '+' : ''}{(theme.sentiment * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {theme.keywords.map((kw) => (
                    <span key={kw} className="text-[10px] px-1.5 py-0.5 rounded glass" style={{ color: 'var(--text-muted)' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function SarcasmReveals({ truths }: { truths: AnalysisResult['sarcasm_analysis']['hidden_truths'] }) {
  return (
    <div className="glass rounded-2xl p-6" style={{ borderColor: 'rgba(245, 158, 11, 0.15)' }}>
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: '#F59E0B' }}>
        <Sparkles className="w-4 h-4" /> Hidden Truths Revealed
      </h3>
      <div className="space-y-4">
        {truths.map((truth, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass rounded-xl p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: '#FBBF24' }}>
                &ldquo;{truth.original}&rdquo;
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B' }}>
                {(truth.confidence * 100).toFixed(0)}% confident
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span style={{ color: 'var(--text-muted)' }}>They said: </span>
                <span style={{ color: 'var(--text-secondary)' }}>{truth.literal_translation}</span>
              </div>
              <div>
                <span style={{ color: '#F59E0B' }}>They meant: </span>
                <span style={{ color: '#FBBF24' }}>{truth.actual_meaning}</span>
              </div>
            </div>
            <p className="text-[10px] mt-2" style={{ color: 'var(--text-muted)' }}>
              📌 {truth.cultural_note}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AppContent() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showThoughts, setShowThoughts] = useState(false);
  const [sarcasmMode, setSarcasmMode] = useState(false);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [activeWord, setActiveWord] = useState<string>();

  const handleAnalyze = useCallback(async (data: { files: File[]; urls: string[]; text: string }) => {
    setIsAnalyzing(true);
    setShowThoughts(true);
    setAnalysisResult(null);
    setSelectedComment(null);

    try {
      const formData = new FormData();
      data.files.forEach((f) => formData.append('files', f));
      formData.append('urls', JSON.stringify(data.urls));
      formData.append('text', data.text);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Analysis failed');
      const result = await response.json();

      // Let thought stream finish first
      setTimeout(() => {
        setAnalysisResult(result);
        setIsAnalyzing(false);
      }, 8000);
    } catch (error) {
      console.error('Analysis error:', error);
      setIsAnalyzing(false);
      setShowThoughts(false);
    }
  }, []);

  const handleThoughtStreamComplete = useCallback(() => {
    setShowThoughts(false);
  }, []);

  const handleWordClick = (word: string) => {
    setActiveWord(activeWord === word ? undefined : word);
  };

  return (
    <div className="min-h-screen relative">
      <Header />

      <main className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        {/* Dropzone Section */}
        <section className="py-8">
          <Dropzone onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </section>

        {/* Thought Stream */}
        <AnimatePresence>
          {showThoughts && (
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ThoughtStream active={showThoughts} onComplete={handleThoughtStreamComplete} />
            </motion.section>
          )}
        </AnimatePresence>

        {/* Vibe Hub Dashboard */}
        <AnimatePresence>
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Dashboard Title */}
              <div className="text-center">
                <h2 className="text-3xl font-bold font-[family-name:var(--font-display)] text-gradient mb-2">
                  Vibe Hub
                </h2>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Interactive sentiment landscape across languages
                </p>
              </div>

              {/* Sentiment Cards */}
              <SentimentCards data={analysisResult} sarcasmMode={sarcasmMode} />

              {/* Sarcasm Toggle */}
              <div className="flex justify-center py-4">
                <SarcasmToggle
                  enabled={sarcasmMode}
                  onToggle={() => setSarcasmMode(!sarcasmMode)}
                />
              </div>

              {/* 3D Heatmap */}
              <div>
                <h3 className="text-sm font-semibold mb-3 px-1" style={{ color: 'var(--text-secondary)' }}>
                  Opinion Heatmap — Click any node to explore
                </h3>
                <Suspense fallback={
                  <div className="w-full h-[500px] glass rounded-2xl flex items-center justify-center">
                    <div className="animate-pulse text-sm" style={{ color: 'var(--text-muted)' }}>Loading...</div>
                  </div>
                }>
                  <Heatmap3D
                    comments={analysisResult.comments}
                    sarcasmMode={sarcasmMode}
                    onSelectComment={setSelectedComment}
                  />
                </Suspense>
              </div>

              {/* Comment Detail */}
              <AnimatePresence>
                {selectedComment && (
                  <CommentDetail
                    comment={selectedComment}
                    sarcasmMode={sarcasmMode}
                    onClose={() => setSelectedComment(null)}
                  />
                )}
              </AnimatePresence>

              {/* Bottom Grid: Cloud + Themes + Sarcasm */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LanguageCloud
                  words={MOCK_WORD_CLOUD}
                  onWordClick={handleWordClick}
                  activeWord={activeWord}
                />
                <KeyThemes themes={analysisResult.key_themes} />
              </div>

              {/* Sarcasm Reveals (visible when toggle is ON) */}
              <AnimatePresence>
                {sarcasmMode && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <SarcasmReveals truths={analysisResult.sarcasm_analysis.hidden_truths} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Consensus */}
              <ConsensusStatement statement={analysisResult.consensus_statement} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!analysisResult && !showThoughts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl glass-strong flex items-center justify-center animate-float">
              <Brain className="w-10 h-10" style={{ color: 'var(--accent)', opacity: 0.6 }} />
            </div>
            <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] mb-3" style={{ color: 'var(--text-primary)' }}>
              Ready to analyze the vibes
            </h2>
            <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
              Drop images, paste YouTube links, or type comments in Tamil, English, or Tanglish.
              <br />
              Our AI pipeline will decode the true sentiment — sarcasm and all.
            </p>
            <div className="flex justify-center gap-6 mt-8">
              {['🖼️ Images', '🔗 YouTube', '📄 PDFs', '✍️ Text'].map((item) => (
                <span key={item} className="text-xs glass rounded-full px-3 py-1.5" style={{ color: 'var(--text-secondary)' }}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
