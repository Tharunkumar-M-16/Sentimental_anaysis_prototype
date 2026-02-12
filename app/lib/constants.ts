// ── Cultural Context Database (Tamil Slang / Meme References) ──

export const TAMIL_CULTURAL_MAP: Record<string, { meaning: string; sentiment: number; isSarcastic: boolean; note: string }> = {
    'Romba nalla iruku': {
        meaning: 'Terrible / Disappointing',
        sentiment: -0.7,
        isSarcastic: true,
        note: 'Common sarcastic phrase in Tamil meme culture. Literally "Very good" but always used sarcastically.',
    },
    'Gethu': {
        meaning: 'Bold / Cool attitude',
        sentiment: 0.8,
        isSarcastic: false,
        note: 'Chennaislang for expressing admiration for boldness or swagger.',
    },
    'கெத்து': {
        meaning: 'Bold / Cool attitude',
        sentiment: 0.8,
        isSarcastic: false,
        note: 'Tamil script version of "Gethu".',
    },
    'Vera level': {
        meaning: 'Next level / Extraordinary',
        sentiment: 0.9,
        isSarcastic: false,
        note: 'Tanglish expression meaning something is exceptionally good.',
    },
    'Vera mari': {
        meaning: 'Different kind / Unusually bad',
        sentiment: -0.5,
        isSarcastic: true,
        note: 'Often used sarcastically to mean something is unusually problematic.',
    },
    'Appadiye shock ayitten': {
        meaning: 'I was completely shocked',
        sentiment: -0.3,
        isSarcastic: true,
        note: 'Meme-originated phrase, usually sarcastic expressing mock surprise.',
    },
    'Mass': {
        meaning: 'Awesome / Powerful presence',
        sentiment: 0.85,
        isSarcastic: false,
        note: 'Used to describe something with impressive presence or style.',
    },
    'Mokka': {
        meaning: 'Boring / Terrible joke',
        sentiment: -0.6,
        isSarcastic: false,
        note: 'Chennai slang for something that is painfully boring or a bad joke.',
    },
    'Semma': {
        meaning: 'Awesome / Amazing',
        sentiment: 0.85,
        isSarcastic: false,
        note: 'Very popular Tamil slang meaning "excellent" or "top-notch".',
    },
    'Thara local': {
        meaning: 'Ground-level authenticity',
        sentiment: 0.7,
        isSarcastic: false,
        note: 'Means something is authentically local and impressive in its rawness.',
    },
    'Kalaai': {
        meaning: 'Teasing / Trolling',
        sentiment: -0.2,
        isSarcastic: true,
        note: 'Tamil word for playful teasing or mocking, often humorous.',
    },
};

export const THOUGHT_STREAM_MESSAGES: { message: string; type: 'scanning' | 'detecting' | 'analyzing' | 'cultural' | 'discarding' | 'complete' }[] = [
    { message: 'Scanning uploaded content...', type: 'scanning' },
    { message: 'Extracting text from images...', type: 'scanning' },
    { message: 'Tamil script detected — shifting context...', type: 'detecting' },
    { message: 'Tanglish code-mixing identified...', type: 'detecting' },
    { message: 'Processing through sentiment pipeline...', type: 'analyzing' },
    { message: 'Identifying sarcasm in "Romba nalla iruku"...', type: 'analyzing' },
    { message: 'Cultural context: "Gethu" = bold attitude...', type: 'cultural' },
    { message: 'Cross-referencing meme database...', type: 'cultural' },
    { message: 'Discarding 23 spam messages...', type: 'discarding' },
    { message: 'Filtering emoji floods...', type: 'discarding' },
    { message: 'Clustering similar opinions...', type: 'analyzing' },
    { message: 'Generating consensus statement...', type: 'analyzing' },
    { message: 'Building visualization data...', type: 'complete' },
    { message: 'Analysis complete ✓', type: 'complete' },
];
