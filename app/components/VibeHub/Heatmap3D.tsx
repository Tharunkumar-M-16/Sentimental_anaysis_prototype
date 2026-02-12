'use client';

import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Comment } from '../../lib/types';

interface HeatmapPointProps {
    position: [number, number, number];
    color: string;
    size: number;
    comment: Comment;
    sarcasmMode: boolean;
    onClick: (comment: Comment) => void;
}

function HeatmapNode({ position, color, size, comment, sarcasmMode, onClick }: HeatmapPointProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.scale.setScalar(hovered ? size * 1.4 : size);
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.05;
        }
    });

    const displayColor = sarcasmMode && comment.sarcasm.detected
        ? '#F59E0B'
        : color;

    return (
        <group position={position}>
            <mesh
                ref={meshRef}
                onClick={() => onClick(comment)}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial
                    color={displayColor}
                    emissive={displayColor}
                    emissiveIntensity={hovered ? 0.8 : 0.3}
                    transparent
                    opacity={0.85}
                />
            </mesh>
            {hovered && (
                <Html distanceFactor={10} position={[0, 0.3, 0]}>
                    <div className="glass-strong rounded-lg px-3 py-2 text-xs max-w-[200px] pointer-events-none"
                        style={{ color: '#F1F5F9', whiteSpace: 'nowrap' }}>
                        <div className="font-semibold mb-1" style={{ color: displayColor }}>
                            {comment.sentiment.label.toUpperCase()} ({(comment.sentiment.score * 100).toFixed(0)}%)
                        </div>
                        <div className="truncate" style={{ color: '#94A3B8' }}>
                            {comment.text.slice(0, 50)}...
                        </div>
                        {sarcasmMode && comment.sarcasm.detected && (
                            <div className="mt-1 text-[10px]" style={{ color: '#F59E0B' }}>
                                ⚡ Sarcasm: {comment.sarcasm.actual_meaning}
                            </div>
                        )}
                    </div>
                </Html>
            )}
        </group>
    );
}

function AxisLabels() {
    return (
        <>
            {/* X: Time */}
            <Text position={[3, -2, 0]} fontSize={0.2} color="#475569" anchorX="center">
                Time →
            </Text>
            {/* Y: Sentiment */}
            <Text position={[-3.5, 0, 0]} fontSize={0.2} color="#475569" anchorX="center" rotation={[0, 0, Math.PI / 2]}>
                Sentiment →
            </Text>
            {/* Grid Lines */}
            {[-1, -0.5, 0, 0.5, 1].map((y) => (
                <mesh key={y} position={[0, y * 1.5, 0]}>
                    <boxGeometry args={[6, 0.005, 0.005]} />
                    <meshBasicMaterial color="#1E293B" transparent opacity={0.3} />
                </mesh>
            ))}
        </>
    );
}

interface Heatmap3DProps {
    comments: Comment[];
    sarcasmMode: boolean;
    onSelectComment: (comment: Comment) => void;
}

export default function Heatmap3D({ comments, sarcasmMode, onSelectComment }: Heatmap3DProps) {
    const points = useMemo(() => {
        return comments.map((c, i) => {
            const x = (i / comments.length) * 5 - 2.5;
            const y = c.sentiment.score * 1.5;
            const z = (Math.random() - 0.5) * 2;
            const color = c.sentiment.score > 0.3 ? '#10B981'
                : c.sentiment.score < -0.3 ? '#EF4444'
                    : '#6366F1';
            const size = 0.6 + c.sentiment.confidence * 0.6;
            return { position: [x, y, z] as [number, number, number], color, size, comment: c };
        });
    }, [comments]);

    return (
        <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden glass">
            <Canvas
                camera={{ position: [4, 3, 5], fov: 50 }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={0.8} />
                <pointLight position={[-10, -10, -10]} intensity={0.3} color="#6366F1" />

                <AxisLabels />

                {points.map((p, i) => (
                    <HeatmapNode
                        key={i}
                        position={p.position}
                        color={p.color}
                        size={p.size}
                        comment={p.comment}
                        sarcasmMode={sarcasmMode}
                        onClick={onSelectComment}
                    />
                ))}

                {/* Ambient Particles */}
                {Array.from({ length: 30 }).map((_, i) => (
                    <mesh key={`particle-${i}`} position={[
                        (Math.random() - 0.5) * 8,
                        (Math.random() - 0.5) * 4,
                        (Math.random() - 0.5) * 6,
                    ]}>
                        <sphereGeometry args={[0.02, 8, 8]} />
                        <meshBasicMaterial color="#6366F1" transparent opacity={0.2} />
                    </mesh>
                ))}

                <OrbitControls
                    enablePan={false}
                    minDistance={3}
                    maxDistance={12}
                    autoRotate
                    autoRotateSpeed={0.3}
                />
            </Canvas>
        </div>
    );
}
