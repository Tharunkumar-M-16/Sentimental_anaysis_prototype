import { Language } from './types';

// Tamil Unicode range: U+0B80 – U+0BFF
const TAMIL_REGEX = /[\u0B80-\u0BFF]/;
const TAMIL_CHAR_REGEX = /[\u0B80-\u0BFF]/g;

// Common Tanglish patterns (Tamil transliterated to English)
const TANGLISH_WORDS = [
    'romba', 'nalla', 'iruku', 'gethu', 'vera', 'level', 'mass', 'mokka',
    'semma', 'thara', 'local', 'kalaai', 'da', 'di', 'machi', 'machan',
    'enna', 'epdi', 'seri', 'illa', 'ippo', 'anga', 'inga', 'poda',
    'podi', 'aama', 'thalaiva', 'anna', 'akka', 'padam', 'paiyan',
    'ponnu', 'ooru', 'veetu', 'saapdu', 'vaa', 'po', 'pannunga',
    'sollunga', 'parunga', 'konjam', 'periya', 'chinna', 'nandri',
];

const TANGLISH_REGEX = new RegExp(`\\b(${TANGLISH_WORDS.join('|')})\\b`, 'gi');

export function detectLanguage(text: string): Language {
    if (!text || text.trim().length === 0) return 'english';

    const tamilMatches = text.match(TAMIL_CHAR_REGEX);
    const tamilRatio = tamilMatches ? tamilMatches.length / text.length : 0;

    // Mostly Tamil script
    if (tamilRatio > 0.3) {
        // Check if also has English words mixed in
        const englishWords = text.replace(TAMIL_REGEX, ' ').trim().split(/\s+/).filter(w => w.length > 2);
        if (englishWords.length > 2) return 'tanglish';
        return 'tamil';
    }

    // Check for Tanglish (Tamil words in English script)
    const tanglishMatches = text.match(TANGLISH_REGEX);
    if (tanglishMatches && tanglishMatches.length >= 2) return 'tanglish';

    // Check for any Tamil characters at all
    if (TAMIL_REGEX.test(text)) return 'tanglish';

    return 'english';
}

export function getLanguageLabel(lang: Language): string {
    switch (lang) {
        case 'tamil': return 'தமிழ்';
        case 'english': return 'English';
        case 'tanglish': return 'Tanglish';
        default: return 'Other';
    }
}
