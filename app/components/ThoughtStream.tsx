'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ThoughtNode } from '../lib/types';
import { THOUGHT_STREAM_MESSAGES } from '../lib/constants';

interface ThoughtStreamProps {
    active: boolean;
    onComplete?: () => void;
}

export default function ThoughtStream({ active, onComplete }: ThoughtStreamProps) {
    const [nodes, setNodes] = useState<(ThoughtNode & { x: number; y: number })[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
    const indexRef = useRef(0);

    useEffect(() => {
        if (active) {
            indexRef.current = 0;
            setNodes([]);

            intervalRef.current = setInterval(() => {
                if (indexRef.current >= THOUGHT_STREAM_MESSAGES.length) {
                    clearInterval(intervalRef.current);
                    onComplete?.();
                    return;
                }

                const msg = THOUGHT_STREAM_MESSAGES[indexRef.current];
                const node = {
                    id: `node-${Date.now()}-${indexRef.current}`,
                    message: msg.message,
                    type: msg.type,
                    x: 10 + Math.random() * 70,
                    y: 20 + Math.random() * 60,
                };

                setNodes((prev) => [...prev.slice(-6), node]);
                indexRef.current++;
            }, 800);
        } else {
            clearInterval(intervalRef.current);
            setNodes([]);
        }

        return () => clearInterval(intervalRef.current);
    }, [active, onComplete]);

    const getTypeColor = (type: ThoughtNode['type']) => {
        switch (type) {
            case 'scanning': return '#0EA5E9';
            case 'detecting': return '#2D8B8B';
            case 'analyzing': return '#6366F1';
            case 'cultural': return '#A855F7';
            case 'discarding': return '#EF4444';
            case 'complete': return '#10B981';
        }
    };

    if (!active && nodes.length === 0) return null;

    return (
        <div ref={containerRef} className="relative w-full h-48 md:h-64 overflow-hidden my-8">
            <AnimatePresence>
                {nodes.map((node) => (
                    <motion.div
                        key={node.id}
                        initial={{ opacity: 0, scale: 0.5, x: `${node.x}%`, y: `${node.y}%` }}
                        animate={{
                            opacity: [0, 1, 1, 0.8],
                            scale: [0.5, 1.05, 1, 0.95],
                            x: `${node.x + (Math.random() - 0.5) * 15}%`,
                            y: `${node.y - 10 - Math.random() * 20}%`,
                        }}
                        exit={{ opacity: 0, scale: 0.3, y: `${node.y - 40}%` }}
                        transition={{ duration: 3, ease: 'easeOut' }}
                        className="absolute"
                        style={{
                            left: `${node.x}%`,
                            top: `${node.y}%`,
                        }}
                    >
                        <div
                            className="glass-strong rounded-2xl px-4 py-2.5 text-sm font-medium whitespace-nowrap max-w-xs"
                            style={{
                                borderColor: `${getTypeColor(node.type)}33`,
                                boxShadow: `0 0 20px ${getTypeColor(node.type)}22`,
                                color: getTypeColor(node.type),
                            }}
                        >
                            <span className="inline-block w-2 h-2 rounded-full mr-2 animate-pulse" style={{ background: getTypeColor(node.type) }} />
                            {node.message}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
