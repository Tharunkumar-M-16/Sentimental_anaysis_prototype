import { NextRequest, NextResponse } from 'next/server';
import { MOCK_ANALYSIS } from '../../lib/mock-data';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const text = formData.get('text') as string || '';
        const urls = JSON.parse(formData.get('urls') as string || '[]');
        const files = formData.getAll('files') as File[];

        // Determine sources
        const sources: string[] = [];
        if (files.length > 0) {
            files.forEach(f => {
                if (f.type.startsWith('image/')) sources.push('image');
                else if (f.type === 'application/pdf') sources.push('pdf');
                else sources.push('text');
            });
        }
        if (urls.length > 0) sources.push('youtube');
        if (text.trim()) sources.push('text');

        // In production, this would:
        // 1. Send images to LLaVA-v1.6-Mistral-7B via Replicate API
        // 2. Scrape YouTube comments via YouTube Data API v3
        // 3. Send all text through Qwen3-235B-A22B for reasoning
        // 4. Run XLM-RoBERTa-Indic for Tamil sarcasm detection
        // 5. Aggregate and return results

        // For now, return enriched mock data
        const result = {
            ...MOCK_ANALYSIS,
            analysis_id: `ppai-${Date.now()}`,
            timestamp: new Date().toISOString(),
            source_metadata: {
                ...MOCK_ANALYSIS.source_metadata,
                sources: [...new Set(sources)] as ('image' | 'youtube' | 'pdf' | 'text' | 'mixed')[],
            },
        };

        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json(result);
    } catch (error) {
        console.error('Analysis error:', error);
        return NextResponse.json(
            { error: 'Analysis failed' },
            { status: 500 }
        );
    }
}
