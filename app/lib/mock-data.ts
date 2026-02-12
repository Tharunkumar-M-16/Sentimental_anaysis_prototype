import { AnalysisResult, Comment, WordCloudItem } from './types';

function makeComment(
    id: string, text: string, lang: 'tamil' | 'english' | 'tanglish',
    score: number, label: 'positive' | 'neutral' | 'negative',
    sarcastic: boolean, source: 'image' | 'youtube' | 'text' | 'pdf',
    opts?: Partial<Comment['sarcasm']>
): Comment {
    return {
        id, text, language: lang,
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        sentiment: { score, label, confidence: 0.7 + Math.random() * 0.25 },
        sarcasm: { detected: sarcastic, confidence: sarcastic ? 0.75 + Math.random() * 0.2 : 0.1, ...opts },
        source, author: `User_${Math.floor(Math.random() * 999)}`,
    };
}

const mockComments: Comment[] = [
    makeComment('c1', 'This product is absolutely incredible! Best purchase I\'ve made this year.', 'english', 0.92, 'positive', false, 'youtube'),
    makeComment('c2', 'Romba nalla iruku, yaarum vaangadheenga', 'tanglish', -0.7, 'negative', true, 'image', {
        literal_meaning: 'It is very good, everyone should buy it',
        actual_meaning: 'It is terrible, nobody should buy it',
        cultural_note: 'Classic Tamil sarcastic inversion — "Romba nalla" always signals sarcasm in meme culture',
    }),
    makeComment('c3', 'இது மிகவும் நல்ல தயாரிப்பு. விலை மட்டும் கொஞ்சம் அதிகம்.', 'tamil', 0.3, 'neutral', false, 'text'),
    makeComment('c4', 'Vera level build quality da! But price enna da ithu 😭', 'tanglish', 0.4, 'positive', false, 'youtube'),
    makeComment('c5', 'The customer service experience was a nightmare. Waited 3 hours on hold.', 'english', -0.85, 'negative', false, 'text'),
    makeComment('c6', 'Gethu product! Thara local quality 🔥', 'tanglish', 0.88, 'positive', false, 'youtube'),
    makeComment('c7', 'Appadiye shock ayitten price paatha. Semma overpriced.', 'tanglish', -0.6, 'negative', true, 'image', {
        literal_meaning: 'I was shocked seeing the price',
        actual_meaning: 'Sarcastically mocking the absurd pricing',
        cultural_note: 'Meme reference — mock shock is a staple of Tamil internet humor',
    }),
    makeComment('c8', 'Decent product for the price point. Nothing extraordinary but works fine.', 'english', 0.2, 'neutral', false, 'pdf'),
    makeComment('c9', 'Mass product! Thalapathy fans assemble 💪', 'tanglish', 0.9, 'positive', false, 'youtube'),
    makeComment('c10', 'எனக்கு இது பிடிக்கவில்லை. தரம் மிகவும் குறைவு.', 'tamil', -0.75, 'negative', false, 'text'),
    makeComment('c11', 'Oh wow, what a revolutionary product. Never seen anything like it before. /s', 'english', -0.6, 'negative', true, 'youtube', {
        literal_meaning: 'Revolutionary and unique product',
        actual_meaning: 'Generic, unoriginal product',
        cultural_note: 'English sarcasm marker "/s" confirms ironic intent',
    }),
    makeComment('c12', 'Mokka product. Waste of money. Return panna mudiyala.', 'tanglish', -0.8, 'negative', false, 'image'),
    makeComment('c13', 'Actually surprised by the quality. Exceeded my expectations!', 'english', 0.82, 'positive', false, 'text'),
    makeComment('c14', 'Semma product! Worth every rupee 💯', 'tanglish', 0.91, 'positive', false, 'youtube'),
    makeComment('c15', 'நான் இதை என் நண்பர்களுக்கு பரிந்துரைக்கிறேன்.', 'tamil', 0.65, 'positive', false, 'text'),
    makeComment('c16', 'Can\'t believe I paid this much for something so basic. Live and learn.', 'english', -0.5, 'negative', false, 'pdf'),
    makeComment('c17', 'Kalaai panrom, but seriously ithu oru waste product', 'tanglish', -0.55, 'negative', true, 'youtube', {
        literal_meaning: 'Just teasing, but seriously this is a waste',
        actual_meaning: 'Genuinely criticizing while softening with humor',
        cultural_note: '"Kalaai" (teasing) used as a social softener before harsh criticism',
    }),
    makeComment('c18', 'Perfect for daily use. Battery life is exceptional.', 'english', 0.78, 'positive', false, 'youtube'),
    makeComment('c19', 'இந்த விலைக்கு இது நல்ல deal.', 'tamil', 0.55, 'positive', false, 'text'),
    makeComment('c20', 'Vera mari design. Yaar da design pannanga ithu?', 'tanglish', -0.45, 'negative', true, 'image', {
        literal_meaning: 'Such a different design',
        actual_meaning: 'The design is bizarrely bad',
        cultural_note: '"Vera mari" can be negative — implying something is oddly different in a bad way',
    }),
];

export const MOCK_ANALYSIS: AnalysisResult = {
    analysis_id: 'ppai-demo-001',
    timestamp: new Date().toISOString(),
    source_metadata: {
        type: 'mixed',
        sources: ['image', 'youtube', 'text', 'pdf'],
        total_comments: 150,
        filtered_spam: 23,
    },
    language_breakdown: { tamil: 45, english: 30, tanglish: 52, other: 0 },
    sentiment_summary: {
        overall_score: 0.65,
        confidence: 0.89,
        distribution: { positive: 60, neutral: 25, negative: 15 },
    },
    sarcasm_analysis: {
        detected_instances: 34,
        hidden_truths: [
            {
                original: 'Romba nalla iruku',
                literal_translation: 'Very good',
                actual_meaning: 'Terrible / Disappointing',
                confidence: 0.94,
                cultural_note: 'Common sarcastic phrase in Tamil meme culture',
            },
            {
                original: 'Appadiye shock ayitten',
                literal_translation: 'I was completely shocked',
                actual_meaning: 'Mock surprise at outrageous pricing',
                confidence: 0.87,
                cultural_note: 'Meme-originated expression of exaggerated disbelief',
            },
            {
                original: 'Vera mari design',
                literal_translation: 'A different kind of design',
                actual_meaning: 'The design is unacceptably bizarre',
                confidence: 0.79,
                cultural_note: '"Vera mari" shifts from admiration to criticism based on tone',
            },
            {
                original: 'Oh wow, revolutionary product /s',
                literal_translation: 'Amazing innovative product',
                actual_meaning: 'Generic, unoriginal product',
                confidence: 0.95,
                cultural_note: 'English sarcasm marker "/s" explicitly signals irony',
            },
        ],
    },
    key_themes: [
        { theme: 'Product Quality', sentiment: 0.72, keywords: ['quality', 'தரம்', 'build', 'gethu'], related_comments: ['c1', 'c6', 'c13'] },
        { theme: 'Pricing Concerns', sentiment: -0.45, keywords: ['price', 'விலை', 'overpriced', 'waste'], related_comments: ['c7', 'c12', 'c16'] },
        { theme: 'Design', sentiment: 0.15, keywords: ['design', 'vera mari', 'look'], related_comments: ['c20', 'c8'] },
        { theme: 'Customer Experience', sentiment: -0.3, keywords: ['service', 'return', 'wait'], related_comments: ['c5', 'c16'] },
        { theme: 'Fan Culture', sentiment: 0.85, keywords: ['mass', 'thalapathy', 'fans', 'gethu'], related_comments: ['c9', 'c6'] },
    ],
    consensus_statement: "Users appreciate the build quality but are sarcastically critical of the pricing strategy, especially in Tamil-speaking communities where 'Gethu' (boldness) is expected at lower price points.",
    comments: mockComments,
};

export const MOCK_WORD_CLOUD: WordCloudItem[] = [
    { text: 'quality', value: 42, language: 'english', sentiment: 'positive' },
    { text: 'gethu', value: 38, language: 'tanglish', sentiment: 'positive' },
    { text: 'கெத்து', value: 35, language: 'tamil', sentiment: 'positive' },
    { text: 'overpriced', value: 30, language: 'english', sentiment: 'negative' },
    { text: 'semma', value: 28, language: 'tanglish', sentiment: 'positive' },
    { text: 'vera level', value: 25, language: 'tanglish', sentiment: 'positive' },
    { text: 'mass', value: 24, language: 'tanglish', sentiment: 'positive' },
    { text: 'mokka', value: 20, language: 'tanglish', sentiment: 'negative' },
    { text: 'தரம்', value: 19, language: 'tamil', sentiment: 'positive' },
    { text: 'waste', value: 18, language: 'english', sentiment: 'negative' },
    { text: 'amazing', value: 17, language: 'english', sentiment: 'positive' },
    { text: 'விலை', value: 16, language: 'tamil', sentiment: 'neutral' },
    { text: 'thara local', value: 15, language: 'tanglish', sentiment: 'positive' },
    { text: 'nightmare', value: 14, language: 'english', sentiment: 'negative' },
    { text: 'kalaai', value: 13, language: 'tanglish', sentiment: 'neutral' },
    { text: 'நல்ல', value: 12, language: 'tamil', sentiment: 'positive' },
    { text: 'design', value: 11, language: 'english', sentiment: 'neutral' },
    { text: 'service', value: 10, language: 'english', sentiment: 'negative' },
    { text: 'deal', value: 9, language: 'english', sentiment: 'positive' },
    { text: 'shock', value: 8, language: 'tanglish', sentiment: 'negative' },
    { text: 'fire', value: 22, language: 'english', sentiment: 'positive' },
    { text: 'மரியாதை', value: 14, language: 'tamil', sentiment: 'positive' },
    { text: 'build', value: 20, language: 'english', sentiment: 'positive' },
    { text: 'battery', value: 12, language: 'english', sentiment: 'positive' },
];
