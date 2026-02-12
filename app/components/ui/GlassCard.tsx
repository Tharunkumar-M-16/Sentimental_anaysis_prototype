'use client';

import React from 'react';

export function GlassCard({
    children,
    className = '',
    glow = false,
    ...props
}: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) {
    return (
        <div
            className={`glass rounded-2xl p-6 ${glow ? 'glow-accent' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function GlowButton({
    children,
    className = '',
    loading = false,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
    return (
        <button
            className={`
        relative px-8 py-3.5 rounded-xl font-semibold text-white overflow-hidden
        transition-all duration-300 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
            style={{
                background: 'linear-gradient(135deg, var(--accent), #6366F1)',
                boxShadow: '0 0 20px var(--accent-glow), 0 4px 15px rgba(0,0,0,0.3)',
            }}
            {...props}
        >
            <span
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)',
                }}
            />
            <span className="relative flex items-center justify-center gap-2">
                {loading && (
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-25" />
                        <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                    </svg>
                )}
                {children}
            </span>
        </button>
    );
}

export function AnimatedCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
    const [display, setDisplay] = React.useState(0);

    React.useEffect(() => {
        const duration = 1500;
        const start = performance.now();
        const from = 0;
        const to = value;

        function animate(now: number) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(from + (to - from) * eased));
            if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }, [value]);

    return (
        <div className="flex flex-col items-center">
            <span className="text-3xl font-bold font-[family-name:var(--font-display)]" style={{ color: 'var(--accent)' }}>
                {display}{suffix}
            </span>
            <span className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{label}</span>
        </div>
    );
}
