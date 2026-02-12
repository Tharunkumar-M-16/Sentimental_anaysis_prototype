import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const { text } = await request.json();

        if (!text || typeof text !== 'string') {
            return NextResponse.json({ error: 'Text is required' }, { status: 400 });
        }

        // Tamil Unicode range: U+0B80 – U+0BFF
        const tamilChars = (text.match(/[\u0B80-\u0BFF]/g) || []).length;
        const ratio = tamilChars / text.length;

        const tanglishWords = [
            'romba', 'nalla', 'iruku', 'gethu', 'vera', 'level', 'mass', 'mokka',
            'semma', 'thara', 'local', 'kalaai', 'da', 'di', 'machi', 'machan',
        ];
        const tanglishRegex = new RegExp(`\\b(${tanglishWords.join('|')})\\b`, 'gi');
        const tanglishMatches = text.match(tanglishRegex);

        let language = 'english';
        if (ratio > 0.3) {
            const englishWords = text.replace(/[\u0B80-\u0BFF]/g, ' ').trim().split(/\s+/).filter((w: string) => w.length > 2);
            language = englishWords.length > 2 ? 'tanglish' : 'tamil';
        } else if (tanglishMatches && tanglishMatches.length >= 2) {
            language = 'tanglish';
        } else if (/[\u0B80-\u0BFF]/.test(text)) {
            language = 'tanglish';
        }

        return NextResponse.json({
            language,
            confidence: ratio > 0.3 ? 0.95 : tanglishMatches ? 0.8 : 0.9,
            details: {
                tamil_char_ratio: ratio,
                tanglish_word_count: tanglishMatches?.length || 0,
            }
        });
    } catch (error) {
        console.error('Language detection error:', error);
        return NextResponse.json({ error: 'Detection failed' }, { status: 500 });
    }
}
