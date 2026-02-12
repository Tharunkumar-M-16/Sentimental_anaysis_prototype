// ── PulsePoint AI Type Definitions ──

export type Language = 'tamil' | 'english' | 'tanglish' | 'other';
export type SentimentLabel = 'positive' | 'neutral' | 'negative';
export type SourceType = 'image' | 'youtube' | 'pdf' | 'text' | 'mixed';

export interface Comment {
  id: string;
  text: string;
  language: Language;
  timestamp: string;
  sentiment: {
    score: number; // -1 to 1
    label: SentimentLabel;
    confidence: number;
  };
  sarcasm: {
    detected: boolean;
    confidence: number;
    literal_meaning?: string;
    actual_meaning?: string;
    cultural_note?: string;
  };
  source: SourceType;
  author?: string;
}

export interface HeatmapPoint {
  x: number; // time index
  y: number; // sentiment score
  z: number; // volume density
  commentId: string;
  color: string;
}

export interface SarcasmInstance {
  original: string;
  literal_translation: string;
  actual_meaning: string;
  confidence: number;
  cultural_note: string;
}

export interface KeyTheme {
  theme: string;
  sentiment: number;
  keywords: string[];
  related_comments: string[];
}

export interface AnalysisResult {
  analysis_id: string;
  timestamp: string;
  source_metadata: {
    type: SourceType;
    sources: SourceType[];
    total_comments: number;
    filtered_spam: number;
  };
  language_breakdown: {
    tamil: number;
    english: number;
    tanglish: number;
    other: number;
  };
  sentiment_summary: {
    overall_score: number;
    confidence: number;
    distribution: {
      positive: number;
      neutral: number;
      negative: number;
    };
  };
  sarcasm_analysis: {
    detected_instances: number;
    hidden_truths: SarcasmInstance[];
  };
  key_themes: KeyTheme[];
  consensus_statement: string;
  comments: Comment[];
}

export interface ThoughtNode {
  id: string;
  message: string;
  type: 'scanning' | 'detecting' | 'analyzing' | 'cultural' | 'discarding' | 'complete';
  progress?: number;
}

export interface WordCloudItem {
  text: string;
  value: number;
  language: Language;
  sentiment: SentimentLabel;
}

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  preview?: string;
}
